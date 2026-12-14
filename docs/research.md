# UI/UX research for the EV Fire Apparatus Charging Heat Calculator

Adapted December 13, 2026 from the December 12 research review for RamTab 1.1.0.

A planner opens a three-truck scenario. Two trucks are charging. Before changing anything, they need to see which two and how much heat enters the bay. Then they select the third truck and look for what changed. A colleague opening the report later needs enough context to explain the same result.

Use that sequence to judge future UI changes. **Can someone identify the active scenario, change one assumption, and trace its effect on total heat to the bay?** The studies below inform that question. The calculator-specific recommendations are design judgments to test against the working app.

## 1. What the evidence supports

**Keep the instructions that earn their space.** In [Chu et al., IEEE TVCG, January 2026](https://doi.org/10.1109/TVCG.2025.3633827), 349 people rated 1,800 visualization images. Perceived complexity initially fell as the proportion of text increased, then rose. The study measured impressions of static images and gives no ideal word count.

For this calculator, spend words where two quantities are easy to confuse. Requested charge power and heat released to the bay can both appear in kW. Give each a specific label wherever it appears. Put a short scenario summary beside **Total heat to bay** so someone opening a shared link can interpret the number without reading an introduction.

**Group by the task.** In a [36-person menu search experiment by Brumby and Zhuang, CHI 2015](https://discovery.ucl.ac.uk/id/eprint/1499240/), boundaries helped people search large, semantically related groups. Grouping unrelated items slowed them down.

Keep charging type, requested power and cabinet location together. In Fleet Inventory, keep each truck’s name, battery capacity (kWh), maximum charge power (kW) and **Charging now** control on the same row. Show the relationship between the two read-only counts in plain language, such as “2 of 3 vehicles charging.” A person trying to change the count should be able to see where to do it.

**Make advanced features findable.** [Findlater and McGrenere, 2010](https://www.cs.ubc.ca/labs/edapt/papers/findlater2010.pdf) found that adaptive menus could improve practiced tasks while reducing awareness of other commands. [Chernev et al., 2015](https://chernev.com/wp-content/uploads/2017/02/ChoiceOverload_JCP_2015.pdf) found that choice overload depends partly on task difficulty and uncertainty. That review concerns consumer decisions and sets no limit on the number of visible fields.

Keep stable, named routes to **Assumptions**, **Calculation Method** and **Populated Equation**. Let people inspect the derivation on demand. If a vehicle maximum limits requested power, show which truck is affected and the limit applied. A collapsed section should never hide the only explanation for an unexpected result.

**Preserve spatial memory.** [Cockburn, Gutwin and Greenberg, CHI 2007](https://csse.canterbury.ac.nz/andrew.cockburn/papers/paper191-cockburn.pdf) distinguish visual search from learned decisions and pointing. Fitts’s law suggests making frequent targets easy to acquire. [Isherwood et al., 2007](https://pubmed.ncbi.nlm.nih.gov/17552310/) found that meaning mattered early in icon learning and familiarity mattered later.

Keep trucks in place when charging status changes. Give each checkbox an accessible name that identifies its truck and a generous activation area. Preserve keyboard focus and scroll position during recalculation. Label actions such as **Save scenario**, **Copy link** and **Open report** with verbs so users can distinguish them on first use.

**Protect the comparison.** [Heer and Bostock at Stanford, CHI 2010](https://idl.cs.washington.edu/files/2010-MTurk-CHI.pdf) replicated findings on the relative accuracy of spatial encodings for proportion judgments. [Fygenson et al., IEEE TVCG, January 2024](https://vis.khoury.northeastern.edu/pubs/Fygenson2023ArrangementMarksImpacts/) show how order and spacing shape the comparisons people make. Their ranking examples favor descending order and even spacing. [MIT’s Rosenholtz group](https://persci.mit.edu/research/clutter/) and its [2007 study](https://pubmed.ncbi.nlm.nih.gov/18217832/) link clutter to search difficulty and color variability.

Here the central comparison is how the same sources change between edits. Keep charger cabinet heat and vehicle/BTMS heat in a consistent order, align their values and use the same unit. If bars are used, give them a shared zero and scale. Show BTU/h and kW as two readings of one total. Make charging status clear from the checkbox even when row color is unavailable.

**Measure more than polish.** [Tractinsky, CHI 1997](https://chi1997.acm.org/proceedings/paper/nt.html) linked aesthetics to perceived usability of ATM layouts. [Wallace et al., ACM TOCHI 2022](https://jeffhuang.com/papers/Readability_TOCHI22.pdf) found substantial individual differences in reading speed across fonts. Their passage tests leave the choice of a calculator font open.

System type and tabular numerals are practical starting points. Test whether a reader can pick out total heat, distinguish it from charging power and find the corresponding value in the report. Record misread units, wrong selections and unnecessary scrolling alongside comments about appearance.

**Keep feedback immediate.** In [Liu and Heer, IEEE InfoVis 2014](https://idl.cs.washington.edu/files/2014-Latency-InfoVis.pdf), adding 500 milliseconds reduced exploration and dataset coverage. The study gives no universal latency target.

After a valid edit, update the charging count, scenario summary, breakdown and headline result together. Leave the caret in the edited field. During incomplete entry, make it clear if the displayed result still belongs to the last valid scenario. Treat a calculated zero as a real result. Defer report generation until requested.

**Keep explanations nearby.** A [2018 meta-analysis](https://doi.org/10.1007/s10648-018-9435-9) supported placing related words and diagrams together in learning materials. A [2020 review of 41 comparisons](https://doi.org/10.1037/edu0000372) found weak evidence for the proposed reduction in cognitive load.

Explain the share of battery thermal management system (BTMS) heat released into the bay beside its percentage control. Show the selected temperature difference (ΔT) with the airflow result. Ask a reader to find the assumption behind that airflow estimate before concluding that the placement helps.

## 2. Standards and design guidance

**Accessibility.** [WCAG 2.2, December 2024](https://www.w3.org/TR/WCAG22/) provides concrete checks. Aim for at least 4.5∶1 contrast for normal text and 3∶1 for essential control boundaries and states. Check 24 × 24 CSS pixel targets or applicable exceptions, keyboard operation, visible unobscured focus and cues beyond color. At 320 CSS pixels, verify that the page reflows. Test Fleet Inventory separately and confine any necessary two-dimensional scrolling to the table.

[Chrome’s extension guidance, September 2012](https://developer.chrome.com/docs/extensions/how-to/ui/a11y) favors native controls. Apply that principle to this web app by using labeled inputs, checkboxes and buttons. Test whether a keyboard or screen reader user can identify a truck, change its charging status and discover the updated total without losing their place. These checks alone cannot establish conformance.

**Controls and feedback.** Apple’s [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) offer platform guidance. The advice on [toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars), [segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls) and [settings](https://developer.apple.com/design/human-interface-guidelines/settings) suggests keeping frequent choices close to their content. Keep Language and Units together in the page header, fleet actions with the inventory, and print and Excel actions in the report.

Keep [feedback](https://developer.apple.com/design/human-interface-guidelines/feedback) near the affected control. When a value is adjusted to a permitted limit, show the accepted value and reason there. If copying fails, offer a selectable link. Apply guidance on [materials](https://developer.apple.com/design/human-interface-guidelines/materials) and [motion](https://developer.apple.com/design/human-interface-guidelines/motion) selectively. Favor opaque working surfaces and respect reduced motion.

**Recognition and disclosure.** [NN/g’s progressive disclosure guidance, December 2006](https://www.nngroup.com/articles/progressive-disclosure/) and [recognition guidance, January 2024](https://www.nngroup.com/articles/recognition-and-recall/) support keeping the path to a feature visible. Distinguish saved scenarios from built-in examples. Keep the active assumptions that explain a result visible in context. Preserve the estimate’s caution in the calculator and report.

**Language and units.** Test language and I-P/SI changes independently. Preserve the app’s existing unit conventions, precision and headline ordering in both the calculator and report. Check long translated labels and right-to-left layouts with real values. Keep equations readable left-to-right and keep units attached to their numbers.

## 3. Contemporary practice and design judgment

[Linear’s March 12, 2026 refresh](https://linear.app/now/behind-the-latest-design-refresh) separates location from view controls. [Raycast’s July 19, 2022 redesign](https://www.raycast.com/blog/a-fresh-look-and-feel) surfaces actions for the current context. Both are product teams’ accounts. For this calculator, keep the title and global controls in a compact header that scrolls with the page. Let the scenario editor and live result occupy the main working area.

The [Figma UI3 discussion, June 28, 2024](https://www.reddit.com/r/FigmaDesign/comments/1dqbd5m/thoughts_on_the_new_ui3_design/) and [VS Code density issue, August 21, 2026](https://github.com/microsoft/vscode/issues/332001) describe space lost to floating or over-separated surfaces. [Nikita Prokopov’s January 5, 2026 critique](https://tonsky.me/blog/tahoe-icons/) illustrates how similar icons can blur distinctions. These are qualitative signals. Use spacing and restrained separators to connect related values. Review the layout at actual working sizes before adding a separate card, toolbar or icon.

**Layout to test.** On wide screens, place the editable scenario beside the result so the user can see both during an edit. On a phone, put a compact result summary near the scenario and provide a direct route from a long fleet back to the result. Keep supporting quantities such as cooling tons, airflow, heat per unit area and per-vehicle heat subordinate to the total. Avoid a fixed banner that obscures rows or focused controls.

**How to evaluate a revision.** Use the same three-truck scenario before and after a design change.

1. Ask a first-time reader which vehicles are charging and how much heat enters the bay. Note whether they mistake requested power for heat.
2. Have them toggle the third truck by keyboard, explain the change using the breakdown, then toggle back. Check that the original result returns and the row and focus stay in place.
3. Ask them to locate the selected ΔT, explain which airflow figure it qualifies and find the same information in the generated report.
4. Repeat with a long fleet, a narrow screen and a right-to-left language. Check whether the same tasks require extra searching or cause misread values.

Use these observations to judge the design. Automated tests can verify values, focus and report consistency. Understanding the result needs observation of people using it.

---

*Source scope.* The original review used author copies and institutional pages. Its summaries of Chu, Isherwood, Rosenholtz and the two learning reviews relied on indexed abstracts. Google Scholar results were inaccessible during that review. This adaptation retains the supplied references. No cited study tested this calculator.
