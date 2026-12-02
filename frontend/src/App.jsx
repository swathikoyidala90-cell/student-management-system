import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

    const API = "http://localhost:5000/students";

    const [students, setStudents] = useState([]);

    const [form, setForm] = useState({
        name: "",
        email: "",
        course: ""
    });

    const [editId, setEditId] = useState(null);


    // GET - Load all students
    const loadStudents = async () => {

        try {
            const response = await axios.get(API);
            setStudents(response.data);
        } 
        catch (error) {
            console.log("Error loading students:", error);
        }
    };


    useEffect(() => {
        loadStudents();
    }, []);


    // Handle form inputs
    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };


    // POST - Add student
    const addStudent = async (e) => {

        e.preventDefault();

        try {

            await axios.post(API, form);

            alert("Student added successfully!");

            setForm({
                name: "",
                email: "",
                course: ""
            });

            loadStudents();

        }
        catch (error) {
            console.log("Error adding student:", error);
        }

    };


    // PUT - Update student
    const updateStudent = async (e) => {

        e.preventDefault();

        try {

            await axios.put(`${API}/${editId}`, form);

            alert("Student updated successfully!");

            setEditId(null);

            setForm({
                name: "",
                email: "",
                course: ""
            });

            loadStudents();

        }
        catch (error) {
            console.log("Error updating student:", error);
        }

    };


    // Select student for editing
    const editStudent = (student) => {

        setEditId(student.id);

        setForm({
            name: student.name,
            email: student.email,
            course: student.course
        });

    };


    // DELETE - Delete student
    const deleteStudent = async (id) => {

        try {

            await axios.delete(`${API}/${id}`);

            alert("Student deleted successfully!");

            loadStudents();

        }
        catch (error) {
            console.log("Error deleting student:", error);
        }

    };


    // Cancel editing
    const cancelEdit = () => {

        setEditId(null);

        setForm({
            name: "",
            email: "",
            course: ""
        });

    };


    return (

        <div className="container">

            <h1>Student Management System</h1>


            {/* Student Form */}

            <form onSubmit={editId ? updateStudent : addStudent}>

                <input
                    type="text"
                    name="name"
                    placeholder="Student Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Student Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="course"
                    placeholder="Student Course"
                    value={form.course}
                    onChange={handleChange}
                    required
                />


                <button type="submit">

                    {editId ? "Update Student" : "Add Student"}

                </button>


                {editId && (

                    <button
                        type="button"
                        onClick={cancelEdit}
                    >
                        Cancel
                    </button>

                )}

            </form>


            {/* Student Table */}

            <h2>Student Details</h2>

            <table>

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Actions</th>
                    </tr>

                </thead>


                <tbody>

                    {students.map((student) => (

                        <tr key={student.id}>

                            <td>{student.id}</td>

                            <td>{student.name}</td>

                            <td>{student.email}</td>

                            <td>{student.course}</td>

                            <td>

                                <button
                                    type="button"
                                    onClick={() => editStudent(student)}
                                >
                                    Edit
                                </button>


                                <button
                                    type="button"
                                    onClick={() => deleteStudent(student.id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default App;