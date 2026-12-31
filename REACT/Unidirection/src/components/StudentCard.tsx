import type { Student } from "./Student";

interface Props {
    student: Student;
    onRemove: (id: number) => void;
}

function StudentCard({ student, onRemove }: Props) {

    return (
        <div>
            <h3>{student.name}</h3>

            <p>Course: {student.course}</p>

            <button onClick={() => onRemove(student.id)}>
                Remove Student
            </button>
        </div>
    );
}

export default StudentCard;