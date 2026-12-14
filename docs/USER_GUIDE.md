# User Guide

This guide is for people using the EV Fire Apparatus Charging Heat Calculator to build a scenario, review results, save or share a scenario, and create reports. For equations and engineering limits, see the [Technical Reference](TECHNICAL_REFERENCE.md).

## Quick Start

Use the hosted app:

[https://blackrockcity.github.io/EV-Fire-Apparatus-Charging-Heat-Calculator](https://blackrockcity.github.io/EV-Fire-Apparatus-Charging-Heat-Calculator)

Or open [`../index.html`](../index.html) directly in a modern browser.

1. Set **Language** and **Units** if needed.
2. Choose a model and select **Add vehicle**, or load the mixed-fleet example. New vehicles start checked.
3. Check the vehicles that charge together. Edit names, battery capacity and maximum charge power in place.
4. Set the charging type, requested power per vehicle, cabinet location and bay area. Open **Charging assumptions** to adjust the loss and operating factors.
5. Read **Total heat to bay** and its two sources. Set the temperature rise beside estimated airflow. Expand **Calculation Method** or **Populated Equation** to check the numbers.
6. Use **Scenarios** to save or load, **Copy link** to share, or **Open Report** to print or export.

No `npm` install is required for normal calculator use.

## Presets and Saved Scenarios

Built-in presets replace the current scenario, and all preset values can be edited afterward.

### Built-in Vehicle Presets

**Fleet Inventory** offers [12 dated configurations with specifications and sources](apparatus-review.md) and a **Custom** option. Choose the year and configuration for your vehicle, then select **Add vehicle**. All names, capacities and limits remain editable.

- **Pierce Volterra (2021)** has a 155 kWh pack. **Pierce Volterra (2025)** has 246 kWh. Both start with a 150 kW planning assumption.
- **Rosenbauer** options include the RTX, Berlin and EVIE RTs, Volvo FE and MAN eTGM aerial ladders, and single- or dual-connection PANTHER configurations. Enter one row per PANTHER and set requested power to the combined supply for that truck.
- **E-ONE Vector (2023)** uses a 150 kW charging limit. Existing shared links and saved cases retain their original values, including any earlier 200 kW assumption.
- **Emergency One EVO 1 (2020)** and **EVO Mark II (2022)** use 280 and 315 kWh respectively, both with 150 kW rapid charging.

An asterisk marks an assumed maximum. Verify the limit for both Volterra builds and the Volvo FE ladder. Editing the limit replaces that assumption. Years identify the documented builds or introductions and may differ from the vehicle registration year.

### Saved Scenarios

Saved scenarios are stored locally in the user's browser using `localStorage`. They are not uploaded anywhere. Clearing browser storage can delete saved scenarios.

Saved scenario names are sanitized, and saved scenario data is normalized through the same validation path as loaded/shared data. Saved scenarios store canonical engineering values plus unit metadata so they can render safely under either I-P or SI display.

## Share URLs

The app writes scenario state, including vehicle names, to the URL query string. **Copy link** offers a selectable URL if clipboard access fails. A recipient can follow **Changed** beside the estimate to review settings that differ from defaults. For a link others can open, use a hosted copy of the calculator. Current URLs include `units=ip` or `units=si`. Older URLs without a `units` parameter still load and default according to the current language/unit rules.

## Reports

`Open Report` opens a polished HTML report in a new tab or window. The report uses the current language and unit system.

Reports include:

- Scenario summary
- Headline results
- Input assumptions
- Fleet inventory
- Heat breakdown
- Calculation method
- Populated equation
- Load context
- Caution text and links

`Print / Save as PDF` uses the browser print dialog. `Download Excel` saves an Excel `.xlsx` report spreadsheet. `Close report` closes the report window.

## Example Use

Fresh defaults and an example truck setup:

- Fresh I-P bay-area default: `3,300 ft²`
- Fresh SI bay-area default: `300 m²`
- Truck: one Rosenbauer RTX charging
- Requested charge power: `150 kW`
- Charger cabinet: in bay
- Ventilation delta T: `10°F` / about `5.6°C`

The default in-bay charger and one RTX produce **66,534 BTU/h (19.50 kW)**. The requested 150 kW is electrical charging power. Moving the cabinet outside the bay removes 7.50 kW of cabinet heat and leaves 12.00 kW from the vehicle. On narrow screens, **View breakdown** jumps to these contributions.

## Languages

Supported languages:

<table>
<tr>
<td>

- English
- Simplified Chinese
- Spanish
- French
- German
- Japanese
- Korean
- Portuguese
- Arabic
- Hindi
- Bengali

</td>
<td>

- Indonesian
- Urdu
- Russian
- Italian
- Vietnamese
- Turkish
- Thai
- Persian / Farsi
- Swahili
- Traditional Chinese
- Dutch
- Polish
- Swedish

</td>
<td>

- Danish
- Norwegian Bokmål
- Finnish
- Czech
- Greek
- Hebrew
- Hungarian

</td>
</tr>
</table>

The language selector controls UI and report text. The units selector controls engineering units. They are separate because bilingual users may work in different engineering systems.

Arabic, Urdu, Hebrew and Persian/Farsi use right-to-left layouts. Formula, calculation method, unit-conversion, and populated equation blocks remain LTR for engineering readability.

## Units

Language controls UI and report text. Units controls engineering units. English defaults to I-P; non-English languages default to SI unless manually overridden. Manual unit overrides persist in `localStorage`.

Fresh defaults:

- I-P bay area: `3,300 ft²`
- SI bay area: `300 m²`

### Imperial / I-P

- Bay area input: `ft²`
- Ventilation delta T input: `°F`
- Airflow output: `CFM`
- Load intensity: `W/ft²`
- Headline result is BTU/h-first
- `kW` and refrigeration tons remain visible

### Metric / SI

- Bay area input: `m²`
- Ventilation delta T input: `°C`
- Airflow output: `m³/h`
- Optional `L/s` equivalent is shown where applicable
- Load intensity: `W/m²`
- Headline result is kW-first
- `BTU/h` and refrigeration tons remain visible as references

## Important Limitations

- This tool estimates **sensible loads only** and is intended for preliminary HVAC sizing.
- Confirm assumptions with OEMs, qualified HVAC designers, and the authority having jurisdiction.
- Set _BTMS exhaust to room = 0 %_ if the truck’s cooling air is fully ducted outdoors.
