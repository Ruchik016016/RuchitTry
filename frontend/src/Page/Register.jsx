import { useEffect, useState } from "react";


const API = "http://localhost:5000/api/students";

const Register = () => {
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    email: "",
    studentId: "",
    className: ""
  });

  // ================= FETCH DATA =================
  const fetchStudents = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setStudents(data.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // ================= INPUT CHANGE =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editId ? "PUT" : "POST";
    const url = editId ? `${API}/${editId}` : API;

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    setForm({
      firstName: "",
      lastName: "",
      gender: "",
      email: "",
      studentId: "",
      className: ""
    });

    setEditId(null);
    fetchStudents();
  };

  // ================= EDIT =================
  const handleEdit = (stu) => {
    setForm(stu);
    setEditId(stu._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (window.confirm("Delete this record?")) {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      fetchStudents();
    }
  };

  return (
    <>
      {/* ===== FORM ===== */}
      <div className="page-bg">
        <div className="form-card">
          <h2>Registration Form</h2>
          <p className="subtitle">Fill out the form carefully for registration</p>

          <form onSubmit={handleSubmit}>
            <div className="row">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="row">
              <select name="gender" value={form.gender} onChange={handleChange} required>
                <option value="">Please Select Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>

              <input
                type="email"
                name="email"
                placeholder="example@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="row">
              <input
                type="text"
                name="studentId"
                placeholder="Student ID"
                value={form.studentId}
                onChange={handleChange}
                required
              />

              <select name="className" value={form.className} onChange={handleChange} required>
                <option value="">Please Select Class</option>
                <option>React</option>
                <option>Node</option>
                <option>Full Stack</option>
              </select>
            </div>

            <button className="submit-btn">
              {editId ? "Update" : "Submit"}
            </button>
          </form>
        </div>
      </div>

      {/* ===== TABLE ===== */}
      <div className="container mt-4">
        <h3>Registered Students</h3>

        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Gender</th>
              <th>Class</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((stu, i) => (
              <tr key={stu._id}>
                <td>{i + 1}</td>
                <td>{stu.firstName} {stu.lastName}</td>
                <td>{stu.email}</td>
                <td>{stu.gender}</td>
                <td>{stu.className}</td>
                <td>
                  <button onClick={() => handleEdit(stu)}>Edit</button>
                  <button onClick={() => handleDelete(stu._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Register;
