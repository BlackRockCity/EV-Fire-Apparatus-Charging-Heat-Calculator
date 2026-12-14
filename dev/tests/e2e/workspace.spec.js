import { expect, test } from "@playwright/test";

async function openMixedFleet(page) {
  await page.goto("/index.html");
  await page.evaluate(() => applyScenarioPreset("mixed-large-station"));
}

async function expectHeat(page, cabKW, vehKW, totalKW, totalBTU) {
  for (const [id, value] of Object.entries({ cabKW, vehKW, totalKW, totalBTU })) {
    await expect(page.locator(`#${id}`)).toHaveText(value);
  }
  await expect(page.locator("#headlineBTU")).toHaveText(`${totalBTU} BTU/h`);
  await expect(page.locator("#headlineKW")).toHaveText(`${totalKW} kW`);
}

async function toggleInPlace(page, checkbox, expectedCounts, verify) {
  await checkbox.focus();
  const position = () => checkbox.evaluate(input => ({
    scroll: window.scrollY,
    top: input.getBoundingClientRect().top,
    names: Array.from(document.querySelectorAll('#inventoryBody [data-field="name"]'), field => field.value)
  }));
  const start = await position();
  for (const count of expectedCounts) {
    // Press on the page so Playwright cannot repair lost focus before the second toggle.
    await page.keyboard.press("Space");
    await expect(checkbox).toBeFocused();
    await expect(page.locator("#concurrent")).toHaveText(String(count));
    await verify(count);
    expect(await position()).toEqual(start);
  }
}

test("Space toggles the third truck and restores both heat sources without moving the row", async ({ page }) => {
  await openMixedFleet(page);
  const boxes = page.locator("#inventoryBody").getByRole("checkbox");
  await expect(boxes).toHaveCount(3);
  await expect(boxes.nth(0)).toBeChecked();
  await expect(boxes.nth(1)).toBeChecked();
  const vector = boxes.nth(2);
  await expect(vector).toHaveAccessibleName(/E-ONE Vector/);
  await expect(vector).not.toBeChecked();
  await expect(page.locator("#concurrent")).toHaveText("2");
  const original = () => expectHeat(page, "15.00", "24.00", "39.00", "133,068");
  await original();
  await toggleInPlace(page, vector, [3, 2], async count => {
    await expect(vector).toBeChecked({ checked: count === 3 });
    if (count === 3) await expectHeat(page, "22.50", "36.00", "58.50", "199,602");
    else await original();
  });
});

test("a shared link exposes a changed safety factor with assumptions closed and carries it into the report", async ({ page, browser }) => {
  await openMixedFleet(page);
  const summary = "#assumptions > summary";
  await page.locator(summary).click();
  await page.locator("#safetyPct").fill("20");
  await page.locator(summary).click();
  await expect(page.locator("#safetyPct")).toBeHidden();
  await expectHeat(page, "18.00", "28.80", "46.80", "159,682");

  const recipient = await browser.newPage();
  try {
    await recipient.goto(page.url());
    await expect(recipient.locator("#safetyPct")).toBeHidden();
    await expect(recipient.locator("#safetyPct")).toHaveValue("20");
    for (const label of ["Changed", "Safety factor", "20%"]) {
      await expect(recipient.locator(summary)).toContainText(label);
    }
    await expectHeat(recipient, "18.00", "28.80", "46.80", "159,682");
    const popup = recipient.waitForEvent("popup");
    await recipient.locator("#openReport").click();
    const report = await popup;
    await expect(report.getByRole("row").filter({ hasText: "Safety factor" })).toContainText("20%");
    await expect(report.locator("body")).toContainText("159,682 BTU/h / 46.80 kW");
  } finally {
    await recipient.close();
  }
});

test("zero power is valid, a blank edit preserves the last valid heat, and committing restores the default", async ({ page }) => {
  await openMixedFleet(page);
  const power = page.locator("#chargePower");
  const notice = page.locator("#editStatus");
  await power.fill("0");
  await power.press("Tab");
  await expect(power).toHaveValue("0");
  await expect(power).not.toHaveAttribute("aria-invalid", "true");
  await expect(notice).toBeHidden();
  await expectHeat(page, "0.00", "0.00", "0.00", "0");

  await power.fill("100");
  await expectHeat(page, "10.00", "16.00", "26.00", "88,712");
  await power.fill("");
  await expect(power).toBeFocused();
  await expect(power).toHaveValue("");
  await expect(power).toHaveAttribute("aria-invalid", "true");
  await expect(notice).toBeVisible();
  await expect(notice).not.toBeEmpty();
  await expectHeat(page, "10.00", "16.00", "26.00", "88,712");

  await page.keyboard.press("Tab");
  await expect(power).toHaveValue("150");
  await expect(power).not.toHaveAttribute("aria-invalid", "true");
  await expect(notice).toBeHidden();
  await expectHeat(page, "15.00", "24.00", "39.00", "133,068");
});

test("the wildfire note stays by airflow and the method names its variables inline across exports", async ({ page }) => {
  await openMixedFleet(page);
  const message = "Note: on the hottest day of the year, bay doors may have to remain closed due to wildfire smoke.";
  const note = page.locator("#results .smoke-note");
  await expect(note).toBeVisible();
  await expect(note).toHaveText(message);
  await expect(page.locator(".smoke-note + .ventilation #cfm")).toHaveText("12,321");
  await expect(page.locator("footer")).not.toContainText("wildfire smoke");

  const terms = ["i", "requested", "max,i", "total", "i∈charging", "i", "charger", "vehicle", "BTMS→room", "diversity", "safety"];
  await page.locator("#method > summary").click();
  await expect(page.locator("#method .formula-math sub")).toHaveText(terms);
  const popup = page.waitForEvent("popup");
  await page.locator("#openReport").click();
  const report = await popup;
  await expect(report.locator(".formula-ltr sub")).toHaveText(terms);
  await expect(report.locator(".smoke-note")).toHaveText(message);
  const sheet = await page.evaluate(() => generateReportWorksheetXML());
  for (const text of [message, "η_charger", "η_vehicle", "f_BTMS→room", "d_diversity", "s_safety"]) {
    expect(sheet).toContain(text);
  }
  await page.selectOption("#languageSelect", "fr");
  await expect(note).toContainText("fumée");
  await expect(page.locator("#method .formula-math")).toContainText("chargeur");
  await expect(page.locator("#method .formula-math")).toContainText("véhicule");
});

test("all 31 languages reflow at 320 CSS pixels with the fleet and expanded engineering details", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await openMixedFleet(page);
  const languages = await page.locator("#languageSelect option").evaluateAll(items => items.map(item => item.value));
  expect(new Set(languages).size).toBe(31);
  const rtl = ["ar", "ur", "fa", "he"];
  expect(languages).toEqual(expect.arrayContaining(rtl));
  for (const expanded of [false, true]) {
    if (expanded) {
      for (const id of ["assumptions", "method", "equation"]) {
        await page.locator(`#${id} > summary`).click();
      }
    }
    for (const lang of languages) {
      await page.locator("#languageSelect").selectOption(lang);
      const layout = await page.evaluate(() => ({
        direction: document.documentElement.dir,
        equation: getComputedStyle(document.querySelector("#populatedEquation")).direction,
        subscripts: document.querySelectorAll("#method .formula-math sub:not(:empty)").length,
        smoke: document.querySelector(".smoke-note [data-i18n=smokeNote]").innerText.length > 0,
        trucks: document.querySelectorAll("#inventoryBody tr").length,
        open: document.querySelectorAll("#assumptions[open], #method[open], #equation[open]").length,
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
      }));
      expect.soft(layout, `${lang}, expanded=${expanded}`).toEqual({
        direction: rtl.includes(lang) ? "rtl" : "ltr",
        equation: "ltr", subscripts: 11, smoke: true, trucks: 3, open: expanded ? 3 : 0, overflow: 0
      });
    }
  }
});

test("the last truck of a 100-truck shared fleet stays in place on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const trucks = Array.from({ length: 100 }, (_, id) => ({
    id, name: `Engine ${id + 1}`, packKWh: 132, vehMaxKW: 150, charging: true
  }));
  await page.goto(`/index.html?inv=${encodeURIComponent(JSON.stringify(trucks))}`);
  const boxes = page.locator("#inventoryBody").getByRole("checkbox");
  await expect(boxes).toHaveCount(100);
  const last = boxes.last();
  await expect(last).toHaveAccessibleName(/Engine 100/);
  await expect(last).toBeChecked();
  await last.scrollIntoViewIfNeeded();
  await toggleInPlace(page, last, [99, 100], async count => {
    await expect(last).toBeChecked({ checked: count === 100 });
    await expect(last).toBeInViewport();
    await expect(page.locator("#totalKW")).toHaveText(count === 99 ? "1,930.50" : "1,950.00");
  });
});

test("retyping the original area and temperature keeps the visible answer and URL together", async ({ page }) => {
  await openMixedFleet(page);
  for (const [id, original] of [["baySf", "5000"], ["deltaT", "10"]]) {
    const field = page.locator("#" + id);
    await field.fill("");
    await field.pressSequentially(original);
    await field.press("Tab");
    await expect(field).toHaveValue(original);
  }
  await expect(page.locator("#cfm")).toHaveText("12,321");
  await expect(page.locator("#wPerSf")).toHaveText("7.80");
  const params = new URL(page.url()).searchParams;
  expect(params.get("sf")).toBe("5000");
  expect(params.get("dt")).toBe("10");
});

test("fractional overrides survive save and link fallback, including inactive assumptions", async ({ page }) => {
  await openMixedFleet(page);
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", {value:undefined}));
  await page.locator("#assumptions summary").click();
  await page.locator("#etaCharger").fill("95.25");
  await page.locator("#btmsToRoom").fill("92.5");
  await page.locator("#safetyPct").fill("12.5");
  await page.locator("#cabinetLocation").selectOption("out");
  await expect(page.locator("#etaCharger")).toBeDisabled();
  await expect(page.locator("#cabinetHeat")).toBeHidden();
  await expect(page.locator("#vehicleHeat")).toBeVisible();
  const kw = await page.locator("#totalKW").innerText();
  const saved = await page.evaluate(() => saveCurrentScenario("Fractional").data);
  expect(saved).toMatchObject({safetyPct:12.5, etaCharger:95.25, btmsToRoom:92.5});
  await page.locator("#share").click();
  const fallback = page.locator("#shareFallback input");
  await expect(fallback).toBeFocused();
  await page.goto(await fallback.inputValue());
  await expect(page.locator("#totalKW")).toHaveText(kw);
  for (const value of ["12.5%", "95.25%", "92.5%"]) {
    await expect(page.locator("#assumptionValues")).toContainText(value);
  }
});

test("German assumptions are translated and RTL inputs keep units clear of the value", async ({ page }) => {
  await openMixedFleet(page);
  await page.setViewportSize({width:320,height:720});
  await page.selectOption("#languageSelect","de");
  await expect(page.locator("#assumptionValues")).toContainText("Sicherheitszuschlag");
  await expect(page.locator("#results")).toContainText("Abwärme des Ladeschranks");
  await page.locator("#assumptions summary").click();
  for (const lang of ["ar","he","fa","ur"]) {
    await page.selectOption("#languageSelect",lang);
    const overlaps = await page.locator(".measure").evaluateAll(fields => fields.filter(field => {
      const unit = field.querySelector("span").getBoundingClientRect();
      const box = field.querySelector("input").getBoundingClientRect();
      return unit.right > box.left + box.width / 2;
    }).map(field => field.querySelector("input").id));
    expect(overlaps,lang).toEqual([]);
  }
});

test("a corrected legacy link explains limits even while assumptions are closed", async ({ page }) => {
  await page.goto("/index.html#?p=3000&ec=1&br=300&df=999&s=502");
  await expect(page.locator("#warningBox")).toContainText("clamped");
  await expect(page.locator("#chargePower")).toHaveValue("2000");
  await expect(page.locator("#assumptions summary")).toContainText("80%");
  await expect(page.locator("#assumptions summary")).toContainText("Safety factor 100%");
});

test("the empty fleet example opens the three-truck case and edits preserve the next click", async ({ page }) => {
  await page.goto("/index.html");
  await page.locator("#example").click();
  const rows = page.locator("#inventoryBody tr");
  await expect(rows).toHaveCount(3);
  await expect(rows.first().getByRole("checkbox")).toBeFocused();
  const name = rows.last().getByRole("textbox");
  await name.fill("Reserve 3");
  const check = rows.last().getByRole("checkbox");
  await check.click();
  await expect(check).toHaveAccessibleName(/Reserve 3/);
  await expect(check).toBeChecked();
  await expectHeat(page, "22.50", "36.00", "58.50", "199,602");
  await page.selectOption("#cabinetLocation", "out");
  await expectHeat(page, "0.00", "36.00", "36.00", "122,832");
  await expect(page.locator("#cabinetHeat")).toBeHidden();
  await page.locator("#assumptions summary").click();
  await page.locator("#btmsToRoom").fill("0");
  await expect(page.locator("#vehicleHeat")).toBeHidden();
  await expectHeat(page, "0.00", "0.00", "0.00", "0");
});

test("a shared phone estimate links directly to changed assumptions with reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openMixedFleet(page);
  await page.locator("#assumptions summary").click();
  await page.fill("#safetyPct", "15");
  await expect(page).toHaveURL(/[?&]s=15(?:&|$)/);
  await page.goto(page.url());
  const jump = page.locator(".mobile-answer .review-changes");
  await expect(jump).toBeInViewport();
  await expect(jump).toHaveAccessibleName(/Safety factor 15%/);
  await jump.press("Enter");
  await expect(page.locator("#assumptions summary")).toBeFocused();
  await expect(page.locator("#safetyPct")).toHaveValue("15");
  await expect(page.locator("#safetyPct")).toBeVisible();
  await page.fill("#safetyPct", "0");
  await expect(jump).toBeHidden();
  await page.locator("#toResults").press("Enter");
  await expect(page.locator("#results")).toBeFocused();
  await expect(page.locator("#cabKW")).toBeInViewport();
});

test("the two PANTHER connections change the limit while counting one truck", async ({ page }) => {
  await page.goto("/index.html");
  await page.setViewportSize({ width: 320, height: 780 });
  await page.fill("#chargePower", "300");
  for (const [id, limit, heat] of [["PANTHER_1", 150, "19.50"], ["PANTHER_2", 300, "39.00"]]) {
    await page.selectOption("#truckModelSelect", id);
    await expect(page.locator("#modelSpecs")).toHaveText(`256 kWh · ${limit} kW`);
    await page.locator("#addTruck").press("Enter");
    const row = page.locator("#inventoryBody tr");
    await expect(row).toHaveCount(1);
    await expect(row.getByRole("textbox")).toHaveValue(/PANTHER.*\(2026\)$/);
    await expect(page.locator("#totalKW")).toHaveText(heat);
    await expect(page.locator("#invTotalCapacity")).toHaveText("256");
    await expect(row.locator("[data-field=vehMaxKW]")).toHaveValue(String(limit));
    expect(await row.getByRole("textbox").evaluate(field =>
      field.scrollHeight <= field.clientHeight + 1 && field.scrollWidth <= field.clientWidth + 1
    )).toBe(true);
    await row.getByRole("button").click();
  }
});

test("year labels and assumed limits follow the selected truck through edits, links and language changes", async ({ page }) => {
  await page.goto("/index.html");
  const picker = page.locator("#truckModelSelect");
  await picker.selectOption("VOL_2025");
  await expect(picker).toHaveAccessibleDescription(/246 kWh.*150 kW.*Assumed charge limit/);
  await page.click("#addTruck");
  await picker.selectOption("VOL");
  await page.click("#addTruck");
  await expect(page.locator("#invTotalCapacity")).toHaveText("401");
  await expect(page.locator("#totalKW")).toHaveText("39.00");
  await page.goto(await page.evaluate(() => location.href));
  const rows = page.locator("#inventoryBody tr");
  await expect(rows.nth(0).getByRole("textbox")).toHaveValue("Pierce Volterra (2025)");
  await expect(rows.nth(1).getByRole("textbox")).toHaveValue("Pierce Volterra (2021)");
  await expect(page.locator(".charge-limit.assumed")).toHaveCount(2);
  await page.selectOption("#languageSelect","fr");
  await expect(page.locator("#assumedLimit")).toContainText("Limite de charge");
  await rows.nth(0).getByRole("textbox").fill("Engine 25");
  await rows.nth(0).getByRole("textbox").press("Enter");
  await expect(rows.nth(0).getByRole("checkbox")).toHaveAccessibleName(/Engine 25/);
  await expect(rows.nth(0).locator("[data-field=vehMaxKW]")).toHaveAccessibleDescription(/Limite de charge/);
  await rows.nth(0).locator("[data-field=vehMaxKW]").fill("80");
  await expect(page.locator("#totalKW")).toHaveText("29.90");
  await expect(rows.nth(0).locator(".charge-limit.assumed")).toHaveCount(0);
  await expect(rows.nth(1).locator(".charge-limit.assumed")).toHaveCount(1);
  await page.reload();
  await expect(rows.nth(0).locator("[data-field=vehMaxKW]")).toHaveValue("80");
  await expect(rows.nth(0).locator(".charge-limit.assumed")).toHaveCount(0);
  await rows.nth(1).getByRole("button").click();
  await expect(page.locator("#assumedLimit")).toBeHidden();
});
