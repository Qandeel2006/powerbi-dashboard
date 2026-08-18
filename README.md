# Sales Performance Dashboard

An interactive Power BI dashboard that turns transaction-level sales data into a concise business story: **how much the business sold, where profit comes from, which product lines perform best, how customers pay, and how they rate their experience.**

![Sales Dashboard preview](<Screenshot 2026-03-31 102559.png>)

## Why this dashboard exists

Sales data is useful only when it helps someone make a decision. This report gives business users a single view of commercial health, replacing manual spreadsheet review with an interactive dashboard that can be filtered by date, customer type, and city.

It is designed to answer five practical questions:

1. Are sales volume, revenue, and gross income healthy?
2. Which cities and product lines contribute most to profit?
3. Which categories drive the most units and sales value?
4. Which payment methods do customers prefer?
5. Is customer satisfaction consistent across products?

## Business story at a glance

Across the complete report period (1 January to 30 March 2019), the business sold **5,510 units**, generated **322.97K** in sales, and produced **15.38K** in gross income. The average customer rating was **6.97 / 10**.

The central finding is balance. Profit is distributed across Naypyitaw, Yangon, and Mandalay rather than being reliant on a single city. Sales and profit are also spread across all product lines, while payment methods are used at nearly equal rates. This creates a stable operating base, with focused improvement opportunities in lower-rated products and categories with relatively weaker profit.

## Dashboard walkthrough

| Area | What it shows | Why it matters |
| --- | --- | --- |
| KPI cards | Total Quantity, Total Sales, Average Ratings, and Total Gross Income | An immediate pulse check of demand, revenue, customer satisfaction, and profitability. |
| Date, Customer Type, and City slicers | Dynamic filters for the entire page | Lets users investigate a period, customer segment, or location without changing the report design. |
| Product Line by City | Units sold by product line | Reveals category demand and local differences. |
| Profit by City | Gross income contribution by location | Shows whether profitability is geographically concentrated or balanced. |
| Profit per Product | Profit contribution of each product line | Highlights categories to scale, protect, or review. |
| Invoice ID by Payment | Payment-method mix | Indicates customer payment preferences and the importance of maintaining flexible checkout options. |
| Quantity and Sales by Product | Product-level detail table | Connects high-level KPIs to the underlying product-line results. |
| Ratings by Product | Average satisfaction by category | Helps identify where customer experience can be improved. |

## Key findings from the full report

- **Strong commercial activity:** 5,510 units produced 322.97K in sales.
- **Healthy profitability:** gross income totals 15.38K, confirming that sales are converting into profit.
- **Balanced city performance:** Naypyitaw, Yangon, and Mandalay each contribute roughly 5K in gross income, reducing dependence on one market.
- **Diversified product portfolio:** fashion accessories, food and beverages, and electronic accessories are among the strongest volume categories; even the lowest observed category remains commercially meaningful.
- **Food and beverages leads the detailed table:** 952 units and more than 56K in sales. Health and beauty has the lowest listed sales volume at 854 units, making it a sensible category to examine for pricing, assortment, or promotion opportunities.
- **Consistent satisfaction:** product ratings cluster in a narrow 6.8-7.1 range. This suggests a generally dependable customer experience, but there is room to lift lower-rated categories such as home and lifestyle.
- **Flexible payment experience matters:** cash, credit card, and e-wallet use are each close to one-third of invoices. No single payment method dominates, so retaining all three supports customer convenience.

## Reading the screenshot correctly

The included dashboard image is a **filtered view**, not the complete-report total. It is filtered to:

- Date: **1 January 2019 - 19 March 2019**
- Customer type: **Member**
- City: **All**

Within that view, the dashboard shows 2,793 units, 166.84K in sales, 7.94K gross income, and a 6.94 average rating. Remove or adjust the slicers in Power BI to explore other customer segments, cities, and time windows.

## How to use the report

1. Open [`your-dashboard-sales.pbix`](your-dashboard-sales.pbix) in Power BI Desktop.
2. Use the slicers at the top of the page to set the time period, customer type, and city.
3. Select a bar, donut segment, or table row to cross-filter the remaining visuals.
4. Hover over data points for precise values and use the product table to validate summary KPIs.
5. Reset selections when you want to return to the overall business view.

> Power BI Desktop is required to edit the report. If you connect the report to a new or refreshed data source, update the data-source credentials and refresh settings in Power BI Desktop.

## Recommended actions

- Protect the broad product and city mix that currently makes the business resilient.
- Investigate lower-profit or lower-rated categories, beginning with Health and Beauty and Home and Lifestyle.
- Compare member and non-member behavior to identify loyalty or pricing opportunities.
- Continue supporting cash, credit card, and e-wallet payments, as usage is evenly distributed.
- Use date filtering to watch for changes in demand, margin, and ratings before they become broad performance issues.

## Project files

| File | Description |
| --- | --- |
| [`your-dashboard-sales.pbix`](your-dashboard-sales.pbix) | Interactive Power BI dashboard. |
| [`report.pdf`](report.pdf) | Narrative report covering the dashboard metrics and interpretations. |
| [`Screenshot 2026-03-31 102559.png`](<Screenshot 2026-03-31 102559.png>) | Preview of a filtered dashboard state. |

## Tools used

- Power BI Desktop
- Power Query / DAX measures within the PBIX report

---

This dashboard is best used as a decision-support view: begin with the KPI cards, investigate the contributing city or product line, and then use the slicers to turn an overall result into a focused business question.
