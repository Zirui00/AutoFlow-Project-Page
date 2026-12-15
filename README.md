# AutoFlow
[Project page](https://zirui00.github.io/AutoFlow-Project-Page/) · [Paper](./AutoFlow.pdf)

Static GitHub Pages site. No build or dependencies. Preview with `python3 -m http.server 8000` and open http://localhost:8000.

- Set the two null values at the top of site.js to the public code repository and Hugging Face model URLs. Each turns into a live link automatically.
- Replace AutoFlow.pdf to refresh the manuscript. When arXiv is available, update the paper link and BibTeX in index.html.
- Edit the findings and benchmark summaries in index.html. The rendering logic and gallery prompts are in site.js.
- Edit examples.js for the selected visual cases. Grounding boxes use the 256 × 256 image grid. The arrays of predictions and scores follow the order AutoFlow, Flow Head, Transfusion. Keep model output text verbatim.
- Store individual web images in assets/showcase/ using each case ID as its filename. Reasoning examples pair ID.webp with ID-output.webp. Keep the selection notes and training settings separate from the paper metrics when updating these cases.
- Push to main to publish from the repository root.
