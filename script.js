const chart = document.getElementById("chart");

const width = 975;
const height = 610;

Promise
    .all([
        d3.json("https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/counties.json"),
        d3.json("https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/for_user_education.json")
    ])
    .then(([us, education]) => {
        const color = d3
            .scaleQuantize()
            .domain(d3.extent(education, d => d.bachelorsOrHigher))
            .range(d3.schemePurples[9]);

        const path = d3.geoPath();

        // Map FIPS -> education percentage
        const valuemap = new Map(education.map(d => [d.fips, d.bachelorsOrHigher]));
        const nameMap = new Map(education.map(d => [d.fips, d.area_name + ", " + d.state]));

        // TopoJSON features
        const counties = topojson.feature(us, us.objects.counties).features;
        const states = topojson.mesh(us, us.objects.states, (a, b) => a !== b);

        const svg = d3
            .select("#chart")
            .append("svg")
            .attr("width", width)
            .attr("height", height)
            .attr("viewBox", [0, 0, width, height])
            .attr("style", "max-width: 100%; height: auto;");

        const tooltip = d3
            .select("body")
            .append("div")
            .attr("id", "tooltip")
            .style("position", "absolute")
            .style("visibility", "hidden")
            .style("background", "rgba(0,0,0,0.75)")
            .style("color", "#fff")
            .style("padding", "6px 10px")
            .style("border-radius", "4px")
            .style("font-size", "12px");

        // Counties
        svg.append("g")
            .selectAll("path")
            .data(counties)
            .join("path")
            .attr("class", "county")
            .attr("fill", d => color(valuemap.get(d.id)))
            .attr("d", path)
            .attr("data-fips", d => d.id)
            .attr("data-education", d => valuemap.get(d.id))
            .on("mouseover", (event, d) => {
                const value = valuemap.get(d.id);
                tooltip.style("visibility", "visible")
                    .attr("data-education", value)
                    .html(`
                    <strong>${nameMap.get(d.id)}</strong><br>
                    ${value ? value + "%" : "No Data"}
                    `);
                })
                .on("mousemove", (event) => {
                tooltip.style("top", (event.pageY + 15) + "px")
                        .style("left", (event.pageX + 15) + "px");
                })
                .on("mouseout", () => {
                tooltip.style("visibility", "hidden");
                });

        // State borders
        svg.append("path")
            .datum(states)
            .attr("fill", "none")
            .attr("stroke", "#4a3d68ff")
            .attr("stroke-linejoin", "round")
            .attr("d", path);

        // Legend
        const legendWidth = 260;
        const legendHeight = 10;
        
        const legendX = d3
            .scaleLinear()
            .domain(color.domain())
            .range([0, legendWidth]);

        const legend = svg
            .append("g")
            .attr("id", "legend")
            .attr("transform", "translate(610,40)");

        legend
            .selectAll("rect")
            .data(color.range().map(d => {
                const [min, max] = color.invertExtent(d);
                return [min, max, d];
            }))
            .join("rect")
            .attr("x", d => legendX(d[0]))
            .attr("y", 0)
            .attr("width", d => legendX(d[1]) - legendX(d[0]))
            .attr("height", legendHeight)
            .attr("fill", d => d[2]);

        legend
            .append("g")
            .attr("transform", `translate(0,${legendHeight})`)
            .call(d3
                .axisBottom(legendX)
                    .tickSize(6)
                    .tickFormat(d => `${Math.round(d)}%`)
                    .tickValues(color.range().map(d => color.invertExtent(d)[0]))
            )
            .select(".domain")
            .remove();

        legend
            .append("text")
            .attr("x", 0)
            .attr("y", -10)
            .attr("fill", "currentColor")
            .attr("text-anchor", "start")
            .style("font-size", "12px")
            .style("color", "white")
            .text("Adults with Bachelor's or Higher (%)");
    });