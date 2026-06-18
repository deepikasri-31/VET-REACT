import { useState, useEffect } from "react";
function App() {
  const [name, setName] = useState("");
  const [email,setEmail] = useState("");
  const [department, setDepartment] =useState("");
  const [age, setAge] =useState("");
  const [students, setStudent] =useState([]);
  const [editIndex, setEditIndex] =useState(null);
  useEffect(() => {
    const saveStudents =
    JSON.parse(
      localStorage.getItem("students")
    ) || [];
    setStudent(saveStudents);
  }, []);
  const handleSubmit = () => {
    if (
      name === "" ||
      email === "" ||
      department === "" ||
      age === "" ||
    ) {
      alert("please fill all fields");
      return;
    }
    const student = {
      name,
      email,
      department,
      age
    };
    if( editIndex !== null) {
      const UpdatedStudents = [...students];
      updatedStudents[editIndex] = student;
      setStudents(updatedStudents);
      localStorage.setItem(
        "student",
        JSON.stringify(updatedStudents)
      );
      setEditIndex(null);
    }
    else {
      const updatedStudents = [
        ...students,
        student
      ];
      setStudent(updatedStudents);
      localStorage.setItem(
        "students",
        JSON.stringify(updatedStudents)
      );
    }
    setName("");
    setEmail("");
    setDepartment("");
    setAge("");
  };
  const handleEdit = (index) => {
    const student = students[index];
    setName(student.name);
    setEmail(student.email);
    setDepartment(student.department);
    setAge(student.age);
    setEditIndex(index);
  };
  return(
    <div
    style={{
      width: "700px",
      margin: "30px auto",
      padding: "25px",
      borderRadius: "15px",
      boxShadow:
      "0 0 15px rgba(0,0,0,0.2)"
    }}
    >
<h1 style={{ textAlign: "center" }}>
      Learner Registration 
     </h1>
      <input
      type="text"
       placeholder="Enter Name"
       value={name}
       onChange={(e) =>
        setName(e.target.value)
       }
       style={inputStyle} />
    <input
    type="email"
    placeholder="Enter Email"
    value={email}
    onChange={(e) =>
      setEmail(e.target.value)
    }
    style={inputStyle}
    />
    <input
    type="text"
    placeholder="Enter Department"
    value={department}
    onChange={(e) =>
      setDepartment(e.target.value)
    }
    style={inputStyle}
    />
    <input
    type="number"
    placeholder="Enter Age"
    value={age}
    onChange={(e) =>
      setAge(e.target.value)
    }
    style={inputStyle}
    />
    <button
    onClick={handleSubmit}
    style={buttonStyle}
    >
    {
      editIndex !== null ? "Update Student" : "Add Student"
    }
    </button>
    <h2>
    Student List
    </h2>
    <table
    border="1"
    cellPadding="10"
    style={{
      width: "100%",
      borderCollapse:
      "collapse"
    }}
    >
    <thead>
    <tr> 
    <th>Name</th>
    <th>Email</th>
    <th>Department</th>
    <th>Age</th>
    <th>Actions</th>
    </tr>
    </thead>
    <tbody>
    {
      student.map(
        (student, index) => (
        <tr key={index}>
          <td>{student.name} </td>
            <td>
              {student.email}
            </td> 
          <td>
            {
              student.department
            }
            </td>
            {student.age}
            <td>
              <button
              onClick={() => 
                handleEdit(index)
              }
              >
               Edit
              </button>
              <button
              onClick={() =>
                handleDelete(index)
              }
              style={{
                merginLeft:"10px"
              }}
              >
                Delete
              </button>
          </td>
          </tr>
        ))
}
  </tbody>
  </table>
  </div>
);
}