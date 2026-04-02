import React, { useState, useEffect } from "react";
import axios from "axios";

function AddStudent({ refresh, selectedStudent, setSelectedStudent }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    if (selectedStudent) {
      setName(selectedStudent.name);
      setEmail(selectedStudent.email);
      setCourse(selectedStudent.course);
    }
  }, [selectedStudent]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const student = { name, email, course };

    if (selectedStudent) {
      await axios.put(`http://localhost:8080/students/${selectedStudent.id}`, student);
      setSelectedStudent(null);
    } else {
      await axios.post("http://localhost:8080/students", student);
    }

    setName("");
    setEmail("");
    setCourse("");

    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Name" />
      <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" />
      <input value={course} onChange={(e)=>setCourse(e.target.value)} placeholder="Course" />
      <button type="submit">{selectedStudent ? "Update" : "Add"}</button>
    </form>
  );
}

export default AddStudent;