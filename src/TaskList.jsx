import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onDelete }) {
    /*return (
        <ul>
        {tasks.map((task) => (
            <li key={task.id}>{task.text}</li>
        ))}
        </ul>
    );*/

    if (tasks.length === 0) {
        return <p>No hi ha tasques</p>;
    }

    return (
        <ul>
        {tasks.map((task) => (
            <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
            />
            
        ))}
        </ul>
    );
}