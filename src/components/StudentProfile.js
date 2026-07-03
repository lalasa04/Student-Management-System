import { useEffect, useState } from "react";

export default function StudentProfile() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
  }, []);

  return (
    <div className="page">
      <h2>👨‍🎓 Student Profiles</h2>

      {students.map((s, i) => (
        <div className="card" key={i}>
          <h3>{s.name}</h3>
          <p>Roll No: {s.rollNo}</p>
          <p>Branch: {s.branch}</p>

          <h4>Marks</h4>
          <p>DS: {s.ds}</p>
          <p>Java: {s.java}</p>
          <p>DBMS: {s.dbms}</p>
          <p>OS: {s.os}</p>
          <p>CN: {s.cn}</p>

          <hr />

          <p>Total: {s.total}</p>
          <p>CGPA: {s.cgpa}</p>
        </div>
      ))}
    </div>
  );
}