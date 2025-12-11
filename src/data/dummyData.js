export const summaryData = [
  { title: "Users", value: 1200 },
  { title: "Sales", value: 750 },
  { title: "Revenue", value: "$12,400" },
  { title: "Orders", value: 320 }
];

export const lineChartData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "Visitors",
      data: [300, 500, 400, 700, 600, 800],
      borderColor: "rgba(47,182,173,1)",
      backgroundColor: "rgba(47,182,173,0.08)",
      tension: 0.3,
      fill: true,
      pointRadius: 3
    }
  ]
};

export const barChartData = {
  labels: ["Electronics", "Fashion", "Grocery", "Books", "Other"],
  datasets: [
    {
      label: "Sales",
      data: [200, 300, 150, 250, 100],
      backgroundColor: ["#4e79a7", "#f28e2b", "#e15759", "#76b7b2", "#59a14f"]
    }
  ]
};

export const tableData = [
  { id: 1, name: "John Doe", email: "john@example.com", status: "Active" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", status: "Inactive" },
  { id: 3, name: "Sam Wilson", email: "sam@example.com", status: "Active" },
  { id: 4, name: "Anna Lee", email: "anna@example.com", status: "Pending" },
  { id: 5, name: "Mike Ross", email: "mike@example.com", status: "Active" },
  { id: 6, name: "Emily Clark", email: "emily@example.com", status: "Inactive" }
];
