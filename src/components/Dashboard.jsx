import React from "react";
import SummaryCard from "./SummaryCard";
import ChartCard from "./ChartCard";
import DataTable from "./DataTable";
import { summaryData, lineChartData, barChartData, tableData } from "../data/dummyData";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <main className="dashboard">
      <section className="summary-grid">
        {summaryData.map((s, i) => (
          <SummaryCard key={i} title={s.title} value={s.value} />
        ))}
      </section>

      <section className="charts-grid">
        <ChartCard title="Website Visitors" type="line" data={lineChartData} />
        <ChartCard title="Sales by Category" type="bar" data={barChartData} />
      </section>

      <section className="table-section">
        <h3>User Table</h3>
        <DataTable rows={tableData} />
      </section>
    </main>
  );
};

export default Dashboard;
