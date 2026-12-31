import type { Student } from "./Student";
import StudentCard from "./StudentCard";

interface Props {
    students: Student[];
    onRemove: (id: number) => void;
}

function StudentList({ students, onRemove }: Props) {

    return (
        <div>
            <h2>Student List</h2>

            {students.map(student => (
                <StudentCard
                    key={student.id}
                    student={student}
                    onRemove={onRemove}
                />
            ))}
        </div>
    );
}

export default StudentList;
