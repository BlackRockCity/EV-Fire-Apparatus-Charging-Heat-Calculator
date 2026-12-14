# Electric fire apparatus in the calculator

Configuration review · December 13, 2026

Choose a model in **Fleet Inventory** to preview its battery capacity and charging limit. The year in parentheses identifies the documented configuration. Where the manufacturer gives no formal model year, the label uses a launch, specification, delivery or service year. Verify the build against your own truck.

An **asterisk** marks an assumed charging limit. Replace the value in **Max charge** with the acceptance rate for that truck. The marker travels with the vehicle in saved cases and shared links, and appears in the report and Excel workbook. Entering your own limit clears it for that row.

![Two Volterra generations, the MAN ladder and a dual-input PANTHER in the fleet editor](screenshots/redesign/apparatus-variants.png)

## Vehicle picker

| Configuration | Battery | Max charge | Basis |
|---|---:|---:|---|
| Rosenbauer RTX (2022) | 132 kWh | 150 kW | [Los Angeles debut](https://lafd.org/news/lafd-chief-debuts-arrival-first-electric-fire-engine) and [RTX brochure](https://www.rosenbauer.com/Sharepoint/rba-marketing/Documents/Brochures/Rosenbauer%20RTX%20-%20v6.pdf#page=9) |
| Rosenbauer RT Berlin (2024) | 132 kWh | 150 kW | [Rosenbauer’s Berlin fleet delivery](https://www.rosenbauer.com/en/news/news-hub/specialist-press/2024/07/fuenf-neue-voll-elektrische-rt-fuer-die-berliner-feuerwehr) |
| Rosenbauer RT EVIE (2025) | 132 kWh | 150 kW | [Fire Rescue Victoria’s trial service year](https://www.frv.vic.gov.au/evie-leading-charge-slashing-life-saving-response-times) and [vehicle specifications, page 30](https://www.rosenbauer.com/Products/Vehicles/Pumpers/RT/Leading-the-Charge-EV-Report-FRV.pdf#page=30) |
| Rosenbauer L32A-XS electric · Volvo FE (2024) | 198 kWh | 150 kW* | [Burgenland delivery](https://www.rosenbauer.com/en/news/news-hub/specialist-press/2024/08/rosenbauer-uebergibt-vollelektrische-drehleiter-an-das-landesfeuerwehrkommando-burgenland). The [Volvo FE chassis rating](https://www.volvogroup.com/en/news-and-media/news/2018/may/news-2912374.html) supplies a planning value for the ladder. |
| Rosenbauer L32A-XS electric · MAN eTGM (2026) | 178 kWh gross | 250 kW | [June 2026 debut](https://www.rosenbauer.com/en/news/news-hub/specialist-press/2026/06/world-debut-rosenbauer-and-man-present-the-first-all-electric-aerial-ladder-under-16-tonnes) with the [DC fast-charge option](https://www.rosenbauer.com/en/products/vehicles/aerials/l32a-xs-electric) |
| Rosenbauer PANTHER 6×6 electric · 1×150 kW (2026) | 256 kWh nominal | 150 kW | [Single DC connection](https://www.rosenbauer.com/en/products/vehicles/arff-vehicles/panther-electric) on the [2026 production truck, page 56](https://www.christchurchairport.co.nz/globalassets/about-us/who-we-are/financial-reports/cial---annual-review-2026---fa---210x297mm---for-website---reduced.pdf#page=29) |
| Rosenbauer PANTHER 6×6 electric · 2×150 kW (2026) | 256 kWh nominal | 300 kW | [Combined power of both DC inputs](https://www.rosenbauer.com/en/products/vehicles/arff-vehicles/panther-electric) on the same production truck |
| Pierce Volterra (2021) | 155 kWh | 150 kW* | [Original Madison pumper, page 2](https://www.oshkoshairport.com/hubfs/Volterra/Volterra_OAP_2021.pdf#page=2) |
| Pierce Volterra (2025) | 246 kWh | 150 kW* | [Madison production pumper in service](https://www.piercemfg.com/pierce/press-release/first-production-pierce-volterra-electric-pumperordered-by-city-of-madison-now-in-service) |
| E-ONE Vector (2023) | 327 kWh gross | 150 kW | [March 2023 specification Q122891, page 50](https://manuals.plus/m/ed779714ac55313c7dd6da3c5f1156cd22d8f5d692a942f75c6df1911c75a635.pdf#page=50) |
| Emergency One EVO 1 (2020) | 280 kWh | 150 kW | [Scottish launch](https://www.scottish-enterprise-mediacentre.com/news/worlds-first-electric-fire-engine-designed-and-built-in-scotland-by-emergency-one) and [manufacturer data sheet](https://e1group.co.uk/wp-content/uploads/2024/06/DATA-110a-E1-EV0.pdf) |
| Emergency One EVO Mark II (2022) | 315 kWh | 150 kW | [2022 introduction](https://internationalfireandsafetyjournal.com/powering-up-emergency-one-gears-up-for-interschutz-2022/) and [manufacturer data sheet](https://e1group.co.uk/wp-content/uploads/2024/06/DATA-129b-E1-EV0-Mark-II.pdf) |

Both EVO data sheets describe configurable packs and rapid charging. Check the installed pack and connector for the individual build.

## How the variants affect heat

**Pierce Volterra.** The [Madison station charger](https://www.government-fleet.com/articles/can-electric-fire-trucks-meet-the-needs-of-todays-fire-departments) and [Sacramento Metro Fire briefing, page 15](https://metrofire.ca.gov/files/1bc76c88a/10.12.2023%2BBoard%2BMtg.%2BPacket%2BOCR%27d.pdf#page=15) support 150 kW as a planning assumption. Neither establishes the vehicle acceptance limit for both builds. At the same charging power, their different battery sizes change total fleet capacity while instantaneous heat stays the same.

**PANTHER.** Select one row per truck. Set **Requested power per vehicle** to the total available across the connected inputs. With default in-bay assumptions, 150 kW produces 19.50 kW of heat and 300 kW produces 39.00 kW. Both inputs share the same cabinet location and efficiency in this model. Using the dual-input preset alone leaves the requested power unchanged.

**E-ONE Vector.** The documented build accepts 150 kW at the charging socket. Its onboard generator is rated at 200 kW. New examples use the socket rating. Previously saved fleets and old shared links keep their original names and numbers, including any 200 kW limit. Check those values against your build.

Use **Custom** for other configurations. Capacity values follow the basis reported in the source and may include gross, nominal or usable energy.
