/* =========================================================
   SALES DATA
   Keep all business values in one place. This makes it easy
   to update the dashboard when new sales data is available.
========================================================= */

const salesData = {
  months: ["January", "February", "March"],
  sales: [116291.87, 97219.37, 109455.51],
  orders: [352, 303, 345],
  units: [1965, 1654, 1891],
  grossIncome: [5537.3, 4630.45, 5211.62],
};

const productData = {
  labels: [
    "Food & Beverages",
    "Sports & Travel",
    "Electronic accessories",
    "Fashion accessories",
    "Home & Lifestyle",
    "Health & Beauty",
  ],
  sales: [56144.84, 55122.83, 54337.53, 54305.89, 53861.91, 49193.74],
};

const branchData = {
  labels: ["Yangon", "Mandalay", "Naypyitaw"],
  sales: [106200.37, 106197.67, 110568.71],
};

const chartInstances = [];

/* =========================================================
   SMALL HELPERS
========================================================= */

function formatMoney(value) {
  return `$${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function getThemeColor(variableName) {
  return getComputedStyle(document.body)
    .getPropertyValue(variableName)
    .trim();
}

function getTheme() {
  return {
    teal: getThemeColor("--teal"),
    tealSoft: getThemeColor("--teal-soft"),
    gold: getThemeColor("--gold"),
    muted: getThemeColor("--muted"),
    line: getThemeColor("--line"),
    surface: getThemeColor("--surface"),
  };
}

function createBaseOptions(theme, { currency = false, legend = false, scales } = {}) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: legend,
        position: "bottom",
        labels: {
          color: theme.muted,
          usePointStyle: true,
          boxWidth: 7,
          padding: 16,
        },
      },
      tooltip: {
        backgroundColor: theme.surface,
        titleColor: theme.muted,
        bodyColor: theme.muted,
        borderColor: theme.line,
        borderWidth: 1,
        padding: 10,
        callbacks: {
          label(context) {
            const value = context.parsed.y ?? context.parsed.x ?? context.parsed;
            const formattedValue = currency ? formatMoney(value) : value.toLocaleString();
            return `${context.dataset.label || context.label}: ${formattedValue}`;
          },
        },
      },
    },
    scales:
      scales ||
      {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { color: theme.muted, font: { size: 11 } },
        },
        y: {
          grid: { color: theme.line },
          border: { display: false },
          ticks: {
            color: theme.muted,
            font: { size: 11 },
            callback(value) {
              return currency ? `$${Math.round(value / 1000)}k` : value.toLocaleString();
            },
          },
        },
      },
  };
}

function createChart(canvasId, chartConfig) {
  const canvas = document.getElementById(canvasId);

  if (!canvas || !window.Chart) {
    return;
  }

  chartInstances.push(new Chart(canvas, chartConfig));
}

function createDualAxisScales(theme, valueAxisId, volumeAxisId) {
  return {
    x: {
      grid: { display: false },
      border: { display: false },
      ticks: { color: theme.muted },
    },
    [valueAxisId]: {
      position: "left",
      grid: { color: theme.line },
      border: { display: false },
      ticks: {
        color: theme.muted,
        callback: value => `$${Math.round(value / 1000)}k`,
      },
    },
    [volumeAxisId]: {
      position: "right",
      grid: { drawOnChartArea: false },
      border: { display: false },
      ticks: { color: theme.muted },
    },
  };
}

/* =========================================================
   CHART BUILDERS
========================================================= */

function createSalesChart(theme) {
  createChart("salesChart", {
    type: "line",
    data: {
      labels: salesData.months,
      datasets: [{
        label: "Sales",
        data: salesData.sales,
        borderColor: theme.teal,
        backgroundColor: "rgba(11, 128, 121, 0.12)",
        fill: true,
        tension: 0.38,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: theme.teal,
        pointBorderColor: theme.surface,
        pointBorderWidth: 2,
        borderWidth: 3,
      }],
    },
    options: createBaseOptions(theme, { currency: true }),
  });
}

function createTrendChart(theme) {
  createChart("trendChart", {
    type: "bar",
    data: {
      labels: salesData.months,
      datasets: [
        {
          type: "line",
          label: "Sales",
          data: salesData.sales,
          borderColor: theme.teal,
          backgroundColor: theme.teal,
          tension: 0.35,
          yAxisID: "salesAxis",
          pointRadius: 4,
          borderWidth: 3,
        },
        {
          label: "Orders",
          data: salesData.orders,
          backgroundColor: theme.tealSoft,
          borderRadius: 7,
          yAxisID: "ordersAxis",
        },
      ],
    },
    options: createBaseOptions(theme, {
      legend: true,
      scales: createDualAxisScales(theme, "salesAxis", "ordersAxis"),
    }),
  });
}

function createProductCharts(theme) {
  const shortLabels = ["Food & Bev.", "Sports", "Electronics", "Fashion", "Home", "Health"];

  createChart("productChart", {
    type: "bar",
    data: {
      labels: shortLabels,
      datasets: [{
        label: "Sales",
        data: productData.sales,
        backgroundColor: theme.teal,
        borderRadius: 6,
        barThickness: 16,
      }],
    },
    options: { ...createBaseOptions(theme, { currency: true }), indexAxis: "y" },
  });

  createChart("productBarChart", {
    type: "bar",
    data: {
      labels: productData.labels,
      datasets: [{
        label: "Sales",
        data: productData.sales,
        backgroundColor: [theme.teal, theme.teal, theme.teal, theme.teal, theme.teal, theme.gold],
        borderRadius: 7,
        maxBarThickness: 52,
      }],
    },
    options: createBaseOptions(theme, { currency: true }),
  });
}

function createBranchCharts(theme) {
  const barColors = [theme.tealSoft, theme.tealSoft, theme.teal];

  [
    ["branchChart", 46, 7],
    ["branchBarChart", 90, 9],
  ].forEach(([canvasId, maxBarThickness, borderRadius]) => {
    createChart(canvasId, {
      type: "bar",
      data: {
        labels: branchData.labels,
        datasets: [{
          label: "Sales",
          data: branchData.sales,
          backgroundColor: barColors,
          borderRadius,
          maxBarThickness,
        }],
      },
      options: createBaseOptions(theme, { currency: true }),
    });
  });
}

function createDoughnutChart(canvasId, labels, values, colors, theme, isCurrency = false) {
  createChart(canvasId, {
    type: "doughnut",
    data: {
      labels,
      datasets: [{ data: values, backgroundColor: colors, borderWidth: 0, hoverOffset: 5 }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "70%",
      plugins: {
        legend: {
          position: "bottom",
          labels: { color: theme.muted, usePointStyle: true, boxWidth: 7, padding: 18 },
        },
        tooltip: {
          callbacks: {
            label(context) {
              const value = isCurrency ? formatMoney(context.parsed) : context.parsed.toLocaleString();
              return `${context.label}: ${value}`;
            },
          },
        },
      },
    },
  });
}

function createIncomeChart(theme) {
  createChart("incomeChart", {
    type: "bar",
    data: {
      labels: salesData.months,
      datasets: [
        {
          label: "Sales",
          data: salesData.sales,
          backgroundColor: theme.tealSoft,
          borderRadius: 7,
          yAxisID: "salesAxis",
        },
        {
          label: "Gross income",
          data: salesData.grossIncome,
          backgroundColor: theme.teal,
          borderRadius: 7,
          yAxisID: "incomeAxis",
        },
      ],
    },
    options: createBaseOptions(theme, {
      legend: true,
      scales: createDualAxisScales(theme, "salesAxis", "incomeAxis"),
    }),
  });
}

function buildCharts() {
  const theme = getTheme();

  Chart.defaults.font.family = "DM Sans, Arial, sans-serif";
  Chart.defaults.color = theme.muted;

  createSalesChart(theme);
  createTrendChart(theme);
  createProductCharts(theme);
  createBranchCharts(theme);
  createDoughnutChart("customerChart", ["Member", "Normal"], [164223.44, 158743.3], [theme.teal, "#91c8c3"], theme, true);
  createDoughnutChart("paymentChart", ["Cash", "E-wallet", "Credit card"], [344, 345, 311], [theme.teal, "#91c8c3", theme.gold], theme);
  createIncomeChart(theme);
}

function rebuildCharts() {
  chartInstances.splice(0).forEach(chart => chart.destroy());
  buildCharts();
}

/* =========================================================
   PAGE INTERACTIONS
========================================================= */

const navItems = document.querySelectorAll(".nav-item[data-section]");
const pageSections = document.querySelectorAll(".page-section");

function showSection(sectionId) {
  if (!document.getElementById(sectionId)) {
    return;
  }

  pageSections.forEach(section => {
    section.classList.toggle("active-section", section.id === sectionId);
  });

  navItems.forEach(item => {
    item.classList.toggle("active", item.dataset.section === sectionId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => chartInstances.forEach(chart => chart.resize()), 320);
}

navItems.forEach(item => {
  item.addEventListener("click", () => showSection(item.dataset.section));
});

const themeButton = document.getElementById("themeButton");

themeButton?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeButton.textContent = document.body.classList.contains("dark") ? "☀" : "☼";
  rebuildCharts();
});

const searchInput = document.getElementById("searchInput");

searchInput?.addEventListener("keydown", event => {
  if (event.key !== "Enter") {
    return;
  }

  const searchTerm = event.currentTarget.value.trim().toLowerCase();
  const matchingSection = [...pageSections].find(section =>
    section.textContent.toLowerCase().includes(searchTerm),
  );

  if (matchingSection) {
    showSection(matchingSection.id);
  }
});

document.getElementById("notificationButton")?.addEventListener("click", () => {
  alert("Dashboard update: March sales recovered 12.6% after February's decline.");
});

buildCharts();
