import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StudentAdd() {
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    rollNo: "",
    name: "",
    branch: "",
    year: "",
    ds: "",
    java: "",
    dbms: "",
    os: "",
    cn: ""
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const calculateCGPA = (s) => {
    const marks = [
      Number(s.ds),
      Number(s.java),
      Number(s.dbms),
      Number(s.os),
      Number(s.cn)
    ];

    const total = marks.reduce((a, b) => a + b, 0);
    const percentage = total / 5;

    let cgpa = (percentage / 10).toFixed(2);

    return { total, percentage, cgpa };
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = calculateCGPA(student);

    const newStudent = { ...student, ...result };

    const old = JSON.parse(localStorage.getItem("students")) || [];

    localStorage.setItem(
      "students",
      JSON.stringify([...old, newStudent])
    );

    alert("Student Added Successfully");

    navigate("/search");
  };

  return (
    <div className="page">
      <h2>➕ Add Student (B.Tech)</h2>

      <form onSubmit={handleSubmit}>
        <input name="rollNo" placeholder="Roll No" onChange={handleChange} />
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="branch" placeholder="Branch (CSE/IT/ECE)" onChange={handleChange} />
        <input name="year" placeholder="Year" onChange={handleChange} />

        <input name="ds" placeholder="Data Structures" onChange={handleChange} />
        <input name="java" placeholder="Java Programming" onChange={handleChange} />
        <input name="dbms" placeholder="DBMS" onChange={handleChange} />
        <input name="os" placeholder="Operating Systems" onChange={handleChange} />
        <input name="cn" placeholder="Computer Networks" onChange={handleChange} />

        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}