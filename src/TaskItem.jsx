import { FaTrash } from "react-icons/fa";

export default function TaskItem({ task, onToggle, onDelete }) {
    return (
        <li>
            <span
                onClick={() => onToggle(task.id)}
                className={task.completed ? "completed" : ""}
            >
                {task.text}
            </span>
            <button onClick={() => onDelete(task.id)}>
                <FaTrash/>
            </button>
            </li>
        );
}

