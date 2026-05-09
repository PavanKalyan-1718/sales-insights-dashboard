const salesData = [
  { region: "North", category: "Software", product: "CRM Suite", revenue: 42000, units: 21 },
  { region: "South", category: "Services", product: "Support Plan", revenue: 18000, units: 36 },
  { region: "West", category: "Software", product: "Analytics Pro", revenue: 51000, units: 17 },
  { region: "East", category: "Hardware", product: "Edge Device", revenue: 26000, units: 13 },
  { region: "North", category: "Services", product: "Training Pack", revenue: 22000, units: 28 },
  { region: "West", category: "Hardware", product: "Retail Sensor", revenue: 34000, units: 19 },
  { region: "South", category: "Software", product: "Forecast Cloud", revenue: 39000, units: 15 },
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function groupSum(items, key) {
  return items.reduce((accumulator, item) => {
    accumulator[item[key]] = (accumulator[item[key]] || 0) + item.revenue;
    return accumulator;
  }, {});
}

function renderKpis() {
  const totalRevenue = salesData.reduce((sum, item) => sum + item.revenue, 0);
  const totalUnits = salesData.reduce((sum, item) => sum + item.units, 0);
  const averageDealSize = Math.round(totalRevenue / salesData.length);
  const bestRegion = Object.entries(groupSum(salesData, "region")).sort((a, b) => b[1] - a[1])[0][0];

  const metrics = [
    ["Revenue", currency.format(totalRevenue)],
    ["Units Sold", totalUnits],
    ["Avg Deal", currency.format(averageDealSize)],
    ["Top Region", bestRegion],
  ];

  document.getElementById("kpis").innerHTML = metrics
    .map(([label, value]) => `<article class="kpi-card"><span>${label}</span><strong>${value}</strong></article>`)
    .join("");
}

function renderBars(targetId, groupedData) {
  const max = Math.max(...Object.values(groupedData));
  document.getElementById(targetId).innerHTML = Object.entries(groupedData)
    .map(
      ([label, value]) => `
        <div class="bar">
          <div class="bar-label">
            <span>${label}</span>
            <span>${currency.format(value)}</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${(value / max) * 100}%"></div>
          </div>
        </div>
      `,
    )
    .join("");
}

function renderProducts() {
  const topProducts = [...salesData]
    .sort((a, b) => b.revenue - a.revenue)
    .map(
      (item) => `
        <div class="product-item">
          <strong>${item.product}</strong>
          <p>${item.category} • ${item.region}</p>
          <span>${currency.format(item.revenue)}</span>
        </div>
      `,
    )
    .join("");

  document.getElementById("products").innerHTML = topProducts;
}

function renderCategories() {
  const categories = groupSum(salesData, "category");
  document.getElementById("categories").innerHTML = Object.entries(categories)
    .map(
      ([label, value]) => `
        <div class="category-card">
          <h3>${label}</h3>
          <p>${currency.format(value)}</p>
        </div>
      `,
    )
    .join("");
}

renderKpis();
renderBars("regions", groupSum(salesData, "region"));
renderProducts();
renderCategories();
