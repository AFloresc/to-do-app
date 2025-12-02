import { useState, useEffect } from "react";
import TaskInput from "./TaskInput";
import TaskList from "./TaskList";
import TaskCounter from "./TaskCounter";
import TaskFilters from "./TaskFilters";
import { v4 as uuidv4 } from "uuid"; 
import { FaTrash } from "react-icons/fa";
import "./App.css"

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // Carregar tasques a l'inici
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  // Guardar tasques si canvien
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Esborrar totes
  function clearTasks() {
    setTasks([]);
  }

  function addTask(text) {
    const newTask = {
      id: uuidv4(),
      text,
      completed: false,
    };
      setTasks([...tasks, newTask]);
    }

  function toggleTask(id) {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  // Contador
  const pendingCount = tasks.filter((t) => !t.completed).length;
  const totalCount = tasks.length;


  // Filtre
  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true; // "all"
  });

  /*
  return (
    <div>
      <h1>To-Do App</h1>
      <TaskInput onAdd={addTask} />
      <TaskList tasks={tasks} />
    </div>
  );
}*/
return (
    <div>
      <h1>To-Do App</h1>
      <TaskInput onAdd={addTask} />
      <TaskCounter pendingCount={pendingCount} totalCount={totalCount} />
      <TaskFilters filter={filter} setFilter={setFilter} />
      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
      {tasks.length > 0 && (
        <button className="clear-btn" onClick={clearTasks}>
          <FaTrash /> Borrar totes les tasques
        </button>
      )}
    </div>
  );
}
