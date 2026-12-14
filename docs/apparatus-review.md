# Electric fire apparatus worth adding

Market review · December 13, 2026

These are recommendations for the vehicle picker. To try one now, select **Custom**, add the truck and edit its battery and **Max charge** values. Set **Requested power per vehicle** to the power available to each truck in that scenario.

**Charging power drives this estimate.** The calculator uses the lower of the requested kW and each checked truck’s limit. Battery kWh contributes to fleet capacity only. A larger battery at the same charging power leaves the instantaneous heat estimate unchanged.

## Four candidate configurations

| Apparatus | Battery | Max charge | Evidence and decision |
|---|---:|---:|---|
| Rosenbauer L32A-XS electric · MAN eTGM | 178 kWh gross | 250 kW DC | [Rosenbauer’s June 2026 announcement](https://www.rosenbauer.com/en/news/news-hub/specialist-press/2026/06/world-debut-rosenbauer-and-man-present-the-first-all-electric-aerial-ladder-under-16-tonnes) and [current product page](https://www.rosenbauer.com/en/products/vehicles/aerials/l32a-xs-electric) document the fast-charge configuration. Include the chassis in the name. |
| Emergency One EVO Mark II | 315 kWh | 150 kW rapid | [Scottish Fire and Rescue Service build](https://e1group.co.uk/index.php/evo-mark-ii/) and [manufacturer data sheet](https://e1group.co.uk/wp-content/uploads/2024/06/DATA-129b-E1-EV0-Mark-II.pdf). A useful example for UK brigades. |
| Emergency One EVO 1 | 280 kWh | 150 kW rapid | [Current range](https://e1group.co.uk/index.php/electric-vehicles/) and [manufacturer data sheet](https://e1group.co.uk/wp-content/uploads/2024/06/DATA-110a-E1-EV0.pdf). Both EVO packs are configurable. The sheets specify rapid charging without naming the connector or current type. |
| Rosenbauer PANTHER 6×6 electric · airport | 256 kWh nominal | 150 kW per DC input, 300 kW combined | [Orderable since October 2024](https://www.rosenbauer.com/en/news/news-hub/specialist-press/2024/10/einsatzorganisationen-koennen-ab-sofort-den-neuen-panther-6x6-electric-bestellen). [Rosenbauer specifies two DC inputs](https://www.rosenbauer.com/en/products/vehicles/arff-vehicles/panther-electric). Label both limits in the picker. |

For the PANTHER, add **one truck**. With a single 150 kW connection, the default in-bay assumptions give 19.50 kW of heat. Two connections delivering 300 kW together give 39.00 kW. The calculator assumes the same cabinet location and efficiency for both inputs. It cannot model two cabinets in different locations independently.

## Existing examples to review

- **Rosenbauer RT and RTX.** The [Berlin RT](https://www.rosenbauer.com/en/news/news-hub/specialist-press/2024/07/fuenf-neue-voll-elektrische-rt-fuer-die-berliner-feuerwehr) and [Fire Rescue Victoria’s EVIE, page 30](https://www.rosenbauer.com/Products/Vehicles/Pumpers/RT/Leading-the-Charge-EV-Report-FRV.pdf#page=30) use 132 kWh and up to 150 kW DC. An RT alias would make these international builds easier to find while sharing the existing [RTX](https://www.rosenbauer.com/Sharepoint/rba-marketing/Documents/Brochures/Rosenbauer%20RTX%20-%20v6.pdf#page=9) inputs.
- **Pierce Volterra.** Madison’s [2021 apparatus, page 2](https://www.oshkoshairport.com/hubfs/Volterra/Volterra_OAP_2021.pdf#page=2) had the 155 kWh pack represented here. The [2025 production pumper](https://www.piercemfg.com/pierce/press-release/first-production-pierce-volterra-electric-pumperordered-by-city-of-madison-now-in-service) has 246 kWh. Verify the production vehicle’s charge limit before assigning it a separate preset.
- **E-ONE Vector.** The current example uses 200 kW. [Line specification Q122891, page 50, archived copy](https://manuals.plus/m/ed779714ac55313c7dd6da3c5f1156cd22d8f5d692a942f75c6df1911c75a635.pdf#page=50) lists a 150 kW CCS1 charging socket and a 200 kW onboard generator. For that build enter 150 kW. A 200 kW request with the example limit would overstate its heat by 6.50 kW under the default in-bay assumptions. Confirm the actual apparatus before generalizing to other builds.

This review covers documented examples. Vehicle options, regional availability and station power can vary. A charger nameplate alone cannot establish the truck’s maximum acceptance rate.
