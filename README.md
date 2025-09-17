# Choropleth Map — FreeCodeCamp Project

This project is a **D3.js choropleth map** built to fulfill the FreeCodeCamp *Data Visualization Certification* requirements.

It visualizes U.S. county-level education data (percentage of adults age 25+ with a bachelor's degree or higher) using a choropleth map. Each county is shaded according to its value, and users can interact with a tooltip for details.

---

## 🎯 User Stories Implemented

1. **Title** with `id="title"`
2. **Description** with `id="description"`
3. **Counties** rendered as `<path>` elements with `class="county"`
4. At least **4 different fill colors** used for counties
5. Each county has `data-fips` and `data-education` attributes
6. A county exists for each provided dataset entry
7. Data attributes match sample data
8. **Legend** with `id="legend"`
9. Legend uses at least **4 different colors**
10. Interactive **tooltip** with `id="tooltip"` on hover
11. Tooltip shows correct `data-education` value

---

## 📊 Datasets Used

- **Education Data**: [for_user_education.json](https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/for_user_education.json)
- **County TopoJSON**: [counties.json](https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/counties.json)

---

## 🛠️ Tech Stack

- **D3.js v7** (visualization)
- **TopoJSON** (geographic data)
- **HTML5 / CSS3** (layout & styling)
- **JavaScript (ES6)**

---

## 🚀 How to Run

1. Clone this repo or copy the `index.html` file.
2. Open `index.html` in a browser.
3. The map will render automatically with data fetched from FCC endpoints.
4. Hover over any county to view details.

---

## ✅ Tests

FreeCodeCamp’s testing bundle is included:

```html
<script src="https://cdn.freecodecamp.org/testable-projects-fcc/v1/bundle.js"></script>
```

Open the FCC test suite from the browser extension or CodePen to verify all tests pass.

---

## 📸 Preview

The choropleth map includes:

- Counties shaded in blue gradient based on education level
- State borders outlined for clarity
- A tooltip showing county name, state, FIPS code, and percentage
- A horizontal legend with labeled thresholds

---

## 📜 License

This project is for educational purposes under the FreeCodeCamp curriculum.

---

👨‍💻 **Author**: Denote
