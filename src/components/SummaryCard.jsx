import React from "react";
import "./SummaryCard.css";

const SummaryCard = ({ title, value }) => {
  return (
    <div className="summary-card">
      <div className="summary-title">{title}</div>
      <div className="summary-value">{value}</div>
    </div>
  );
};

export default SummaryCard;
