import React, { useRef, useState } from 'react';

const App = () => {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const ageRef = useRef(null);

  const [students, setStudents] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const age = ageRef.current.value.trim();

    if (!name || !email || !age) return;

    const newStudent = {
      id: Date.now(),
      name,
      email,
      age,
    };

    setStudents((prevStudents) => [...prevStudents, newStudent]);

    nameRef.current.value = '';
    emailRef.current.value = '';
    ageRef.current.value = '';
  };

  return (
    <div>
      <h2>Student Registration</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" ref={nameRef} required />
        <input type="email" placeholder="Email" ref={emailRef} required />
        <input type="number" placeholder="Age" ref={ageRef} required />
        <button type="submit">Add</button>
      </form>

      <h3>Student List</h3>
      {students.length === 0 ? (
        <p>No students added yet.</p>
      ) : (
        <ul>
          {students.map((student) => (
            <li key={student.id}>
              {student.name} - {student.email} - {student.age}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default App;