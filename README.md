# AutoFlow
[Project page](https://zirui00.github.io/AutoFlow-Project-Page/) · [Paper](./AutoFlow.pdf)

Static GitHub Pages site. No build or dependencies. Preview with `python3 -m http.server 8000` and open http://localhost:8000.

- Set the two null values at the top of site.js to the public code repository and Hugging Face model URLs. Each turns into a live link automatically.
- Replace AutoFlow.pdf to refresh the manuscript. When arXiv is available, update the paper link and BibTeX in index.html.
- Edit the findings in index.html and the task descriptions in site.js. The robot trial counts and eight visual transfer scores are at the end of site.js. Keep the headline averages and task descriptions in sync with the charts.
- The hero image is pre-rendered. To regenerate it, load flow.js after `<canvas id="flow" width="1550" height="1425"></canvas>` on a blank local page. Export the canvas with `document.querySelector('#flow').toDataURL('image/webp', 0.94)` and save the decoded image as assets/flow.webp. The site serves DM Sans and Instrument Serif locally with their licenses in assets/fonts/.
- Edit examples.js for the selected visual cases. Grounding boxes use the 256 × 256 image grid. The arrays of predictions and scores follow the order AutoFlow, Flow Head, Transfusion. Keep model output text verbatim.
- Store individual web images in assets/showcase/ using each case ID as its filename. Reasoning examples pair ID.webp with ID-output.webp. Keep the selection notes and training settings separate from the paper metrics when updating these cases.
- Push to main to publish from the repository root.
