import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function EditStudent() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [edit_Id, setEditId] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
  }, []);

  const handleDelete = (rollNo) => {
    const updated = students.filter((s) => s.rollNo !== rollNo);
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  const handleEdit = (student) => {
    setEditId(student.rollNo);
  };

  const handleChange = (e, rollNo) => {
    const updated = students.map((s) => {
      if (s.rollNo === rollNo) {
        return { ...s, [e.target.name]: e.target.value };
      }
      return s;
    });

    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  return (
    <div className="page">
      <h2>✏️ Edit / Delete Students</h2>

      {students.map((s) => (
        <div className="card" key={s.rollNo}>
          <input
            name="name"
            value={s.name}
            onChange={(e) => handleChange(e, s.rollNo)}
          />

          <input
            name="branch"
            value={s.branch}
            onChange={(e) => handleChange(e, s.rollNo)}
          />

          <p>CGPA: {s.cgpa}</p>

          <button onClick={() => handleEdit(s)}>Edit</button>
          <button onClick={() => handleDelete(s.rollNo)}>Delete</button>
        </div>
      ))}

      <button onClick={() => navigate("/dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
}