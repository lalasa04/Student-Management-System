import { useState } from "react";
import { Link } from "react-router-dom";

export default function SearchStudent() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);

  const handleSearch = () => {
    const data = JSON.parse(localStorage.getItem("students")) || [];

    const found = data.find(
      (s) =>
        s.rollNo === query ||
        s.name.toLowerCase() === query.toLowerCase()
    );

    setResult(found || null);
  };

  return (
    <div className="page">
      <h2>🔍 Search Student</h2>

      <input
        placeholder="Enter Roll No or Name"
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      {result && (
        <div className="card">
          <h3>{result.name}</h3>
          <p>Roll No: {result.rollNo}</p>
          <p>Branch: {result.branch}</p>
          <p>CGPA: {result.cgpa}</p>

          <Link to="/student-profile">View Full Profile</Link>
        </div>
      )}
    </div>
  );
}