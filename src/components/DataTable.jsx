import React, { useState, useMemo } from "react";
import "./DataTable.css";

const DataTable = ({ rows }) => {
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "id", direction: "asc" });

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    let list = rows.filter(r => {
      if (!s) return true;
      return r.name.toLowerCase().includes(s) || r.email.toLowerCase().includes(s) || String(r.id) === s;
    });

    if (sortConfig.key) {
      list.sort((a, b) => {
        const A = a[sortConfig.key];
        const B = b[sortConfig.key];
        if (A < B) return sortConfig.direction === "asc" ? -1 : 1;
        if (A > B) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return list;
  }, [rows, search, sortConfig]);

  const toggleSort = key => {
    setSortConfig(prev =>
      prev.key === key ? { key, direction: prev.direction === "asc" ? "desc" : "asc" } : { key, direction: "asc" }
    );
  };

  return (
    <div className="table-container">
      <div className="table-controls">
        <input
          className="search"
          placeholder="Search id, name or email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th onClick={() => toggleSort("id")}>ID</th>
            <th onClick={() => toggleSort("name")}>Name</th>
            <th onClick={() => toggleSort("email")}>Email</th>
            <th onClick={() => toggleSort("status")}>Status</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr><td colSpan="4" style={{ textAlign: "center", padding: 20 }}>No records</td></tr>
          ) : (
            filtered.map(r => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.name}</td>
                <td>{r.email}</td>
                <td>{r.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
