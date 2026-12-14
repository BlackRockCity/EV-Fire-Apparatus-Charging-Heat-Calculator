# What changes the heat in the bay?

Design and verification note · December 13, 2026

[Compare the matched screens and open the working example](comparison.html) · [Two responsive sketches](layout-study.html) · [Original research](research.md)

**Start with the trucks.** The original app opened with a grid of parameters, including two counts that looked editable. Loading the mixed fleet put the actual switches below both scenario forms. Focusing the third checkbox scrolled the desktop page 871 pixels. Pressing Space returned focus to the document. A recipient could see an unrelated preset in the selector and mistake it for the loaded case.

## Two ways through the same case

The sketches use the same 5,000 ft² bay, in-bay cabinet, 150 kW per vehicle, two checked trucks and one reserve.

| Decision | A · Parameters first | B · Fleet first, selected |
|---|---|---|
| First impression | Charging parameters beside a summary | Named vehicles beside one heat total |
| Repeated edits | Direct access to efficiencies | Direct access to the first checkbox, stable row order |
| Finding assumptions | All values editable at once | One disclosure, values remain visible and deviations link from the answer |
| Phone | Inputs push the result below the fleet | Compact answer above two-line rows, jump to sources |

We chose B on the assumption that people change which trucks charge together more often than they edit efficiency. We have no usage data. Opening one disclosure adds a step for engineers but leaves the cabinet and vehicle contributions in view. We kept independent language and unit controls, native inputs, examples, saved cases, a normal-flow header and a separate report to preserve existing workflows.

The drawing represents the two **heat sources**. The fleet list shows the vehicle count. Move the cabinet outdoors and the dashed boundary moves past it, its heat arrows disappear, and the cabinet line reads zero. Exact amounts are always labeled. An electrical request of 150 kW per vehicle is distinct from the 39.00 kW heat total.

The [calculation method](screenshots/redesign/calculation-method.png) names each variable inline and wraps by heat source on [narrow phones](screenshots/redesign/calculation-method-phone.png). The wildfire-smoke note sits beside the airflow estimate so it remains visible with both equations closed.

## Evidence behind the decisions

Sources checked December 13, 2026. None studied this calculator.

**Experiments and review**

- [Owens et al., November 2019](https://link.springer.com/article/10.1186/s41235-019-0192-1) measured detection of familiar site categories in rapid screenshot streams. Obscuring recognizable features hurt detection. Preserve the familiar editor and answer at phone width. Category recognition says little about understanding units.
- [Seckler et al., CHI 2014](https://storage.googleapis.com/gweb-research2023-media/pubtools/pdf/42513.pdf) tested three registration forms with 65 participants. Combined improvements reduced time, attempts and eye movements. Keep labels by fields and explain corrections locally. The study cannot isolate individual changes or prescribe the column count here.
- [Putkonen et al., May 2025](https://acris.aalto.fi/ws/portalfiles/portal/177471983/Understanding_visual_search_in_graphical_user_interfaces.pdf) tracked 84 people in 10,282 cued searches. Early gaze often favored the upper left, then followed structure. Start with aligned rows at the reading edge. The experiment establishes no RTL rule.
- [Forsey et al., July 2025](https://oro.open.ac.uk/99849/9/99849.pdf) found no significant performance or awareness benefit from initially greying commands in four tasks with 42 military learners. Disabled commands differ from disclosures. Keep advanced settings named and immediately available without a novice mode.
- [McDougall and Isherwood, May 2009](https://pubmed.ncbi.nlm.nih.gov/19363173/) found that closeness of icon and function predicted early identification, with function familiarity more important later. Indexed abstract only. Pair the physical boundary with words and a value. A gear alone would require guessing.
- [Ji et al., IEEE VIS 2024](https://ieeevis.b-cdn.net/vis_2024/pdfs/v-full-1288.pdf) tracked gaze, speed and errors in 24 people reading numeric tables. Different aids favored finding maxima and looking up cells. [Ancker et al., February 2025](https://journals.sagepub.com/doi/10.1177/23814683241255333) likewise report task-dependent results for probability formats. Here the job is to read two exact amounts across edits. Keep them aligned, in kW and in fixed order. Neither study establishes that a chart improves this task.

**Guidance and standards**

Apple’s [HIG](https://developer.apple.com/design/human-interface-guidelines/) informed [named disclosures](https://developer.apple.com/design/human-interface-guidelines/disclosure-controls), [recognizable icons](https://developer.apple.com/design/human-interface-guidelines/icons), [alignment](https://developer.apple.com/design/human-interface-guidelines/layout), [type hierarchy](https://developer.apple.com/design/human-interface-guidelines/typography), [data entry](https://developer.apple.com/design/human-interface-guidelines/entering-data), [nearby feedback](https://developer.apple.com/design/human-interface-guidelines/feedback) and [noncolor cues](https://developer.apple.com/design/human-interface-guidelines/accessibility). The web implementation uses native details and checkboxes. [WCAG 2.2, December 2024](https://www.w3.org/TR/WCAG22/) supplied separate checks for contrast, reflow, keyboard operation, target size, focus and status messages.

**Practitioner opinion and product examples**

- [Spacing Over Cards](https://smagin.fyi/posts/padding-over-cards/) and [HN discussion, August 2025](https://news.ycombinator.com/item?id=45083135) disagree on framing versus whitespace. [VS Code feedback, September 2026](https://github.com/microsoft/vscode/issues/334285) and [comparison screenshots, October 2026](https://code.visualstudio.com/blogs/2026/10/15/modern-ui) show the cost of extra gaps. Give the answer one strong boundary and use rules inside. Avoid a floating card for every figure.
- [r/UXDesign, March 2026](https://www.reddit.com/r/UXDesign/comments/1rsut15/designing_mobile_first_tables_next_tuesday/) and [mobile table examples](https://www.4ourthmobile.com/publications/designing-mobile-tables) prompted compact, repeated mobile rows. [r/web_design](https://www.reddit.com/r/web_design/comments/1y1bgzg/why_do_so_many_websites_still_make_safari_on/) raised Safari zoom concerns. Use 16 px phone fields and retain user zoom. The thread showed relative dates.
- [Soulver’s answer column](https://soulver.app/) (undated) and [Desmos parameter controls, August 2026](https://help.desmos.com/hc/en-us/articles/202529069-Sliders-and-Movable-Points-in-a-Graph) inspired a live answer next to the edit and ΔT next to airflow. These examples suggest a pattern to test. They provide no measured benefit for station planners.

## What was verified

The static file ran directly and through Vite in Chromium. The baseline at 2fb3a3c passed 47 Vitest and 32 Playwright tests. The redesign passed 49 and 44 respectively. After adding the [dated vehicle configurations](apparatus-review.md), the totals reached 51 and 46. The original calculations, defaults, limits, unit ordering, saved schema and URL keys are retained.

| Case | Cabinet kW | Vehicle kW | Total kW | BTU/h |
|---|---:|---:|---:|---:|
| [Two of three](screenshots/redesign/after-desktop.png) | 15.00 | 24.00 | 39.00 | 133,068 |
| [Third checked](screenshots/redesign/three-charging.png) | 22.50 | 36.00 | 58.50 | 199,602 |
| Third unchecked again | 15.00 | 24.00 | 39.00 | 133,068 |
| [Cabinet outside](screenshots/redesign/outside-desktop.png) | 0.00 | 24.00 | 24.00 | 81,888 |
| [Shared 20% safety factor](screenshots/redesign/shared-phone.png) | 18.00 | 28.80 | 46.80 | 159,682 |

- Keyboard focus, row order and scroll stayed put. A 100-vehicle phone case, valid zero, incomplete input, limits, fractional overrides, old links, storage and clipboard fallback were exercised. Retyping 10°F after an intermediate 1°F now restores 12,321 CFM.
- In the [two-truck report](screenshots/redesign/after-report.png), the cabinet and vehicles contribute 15 and 24 kW. The downloaded workbook stored those amounts and the 39 kW total as numbers, with units separate. Chromium print output hid controls.
- In a separate test with a 250 kW request per truck and limits of 150 and 80 kW, the existing model returns 29.90 kW. The former breakdown used 500 kW of requested power. The report, equation, numeric workbook and on-screen sources now use the same 230 kW as the total.
- Inspected [desktop](screenshots/redesign/after-full.png), [tablet](screenshots/redesign/after-tablet.png), [phone](screenshots/redesign/after-phone-full.png), [320 px](screenshots/redesign/after-small.png), [German](screenshots/redesign/german.png) and [Arabic](screenshots/redesign/rtl-inputs.png). All 31 languages reflowed at 320 px with details closed and open. Checked keyboard focus, names, targets, 2× CSS zoom, reduced motion and unit placement in all four RTL languages. axe-core reported no violations under the selected WCAG A/AA tags on the sampled screens.

This was a Chromium review. Native speakers, assistive-technology users and station planners have yet to assess the revision. These checks establish neither WCAG conformance nor HVAC certification.

## Five-minute first-use test

Give a planner the mixed case without instructions. Record the first action, any wrong units, scrolling, requests for help and whether they recover.

1. “What do you think this page estimates? Which trucks are included?”
2. “Include the reserve truck using the keyboard. What changed? Restore the original case.”
3. “What value would you give an HVAC designer? Explain how it differs from 150 kW. Find the airflow and its temperature rise in the report.”
4. Open the shared 20% case. “Why does this estimate differ? Find and change the setting responsible.”

Repeat on a phone. A faster or clearer experience is a prediction until people complete these tasks unaided.
