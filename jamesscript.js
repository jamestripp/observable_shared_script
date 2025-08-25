// Simple bar plot
function simpleBarPlot(data) {
  const width = 400, height = 200;

  const svg = d3.create("svg")
      .attr("width", width)
      .attr("height", height);

  const x = d3.scaleBand()
      .domain(data.map(d => d.name))
      .range([0, width])
      .padding(0.1);

  const y = d3.scaleLinear()
      .domain([0, d3.max(data, d => d.value)])
      .nice()
      .range([height, 0]);

  // Bars
  svg.selectAll("rect")
    .data(data)
    .join("rect")
      .attr("x", d => x(d.name))
      .attr("y", d => y(d.value))
      .attr("width", x.bandwidth())
      .attr("height", d => height - y(d.value))
      .attr("fill", "steelblue");

  // Labels in red
  svg.selectAll("text")
    .data(data)
    .join("text")
      .attr("x", d => x(d.name) + x.bandwidth() / 2)
      .attr("y", d => y(d.value) - 5)
      .attr("text-anchor", "middle")
      .attr("fill", "red")
      .text(d => d.value);

  return svg.node();
}