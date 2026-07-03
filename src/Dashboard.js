import { useEffect, useState } from "react";

export default function Dashboard() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
  }, []);

  const total = students.length;

  const avg =
    students.length > 0
      ? (
          students.reduce((a, b) => a + Number(b.cgpa), 0) /
          students.length
        ).toFixed(2)
      : 0;

  return (
    <div className="page">
      <h2>📊 Dashboard</h2>

      <div className="cards">
        <div className="card">Total Students: {total}</div>
        <div className="card">Average CGPA: {avg}</div>
      </div>
    </div>
  );
}