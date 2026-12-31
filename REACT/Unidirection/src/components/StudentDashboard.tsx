import { useState } from "react";
import type { Student } from "./Student";
import StudentList from "./StudentList";

function StudentDashboard() {

    const [students, setStudents] = useState<Student[]>([
        { id: 1, name: "Rahul", course: ".NET" },
        { id: 2, name: "Priya", course: "Java" },
        { id: 3, name: "Amit", course: "Python" }
    ]);

    const removeStudent = (id: number) => {

        setStudents(prev =>
            prev.filter(student => student.id !== id)
        );
    };

    return (
        <div>
            <h1>Transflower Student Dashboard</h1>

            <p>Total Students: {students.length}</p>

            <StudentList
                students={students}
                onRemove={removeStudent}
            />
        </div>
    );
}

export default StudentDashboard;