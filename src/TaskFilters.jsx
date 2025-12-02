export default function TaskFilters({ filter, setFilter }) {
    return (
        <div className="filters">
        <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
        >
            Totes
        </button>
        <button
            className={filter === "completed" ? "active" : ""}
            onClick={() => setFilter("completed")}
        >
            Fetes
        </button>
        <button
            className={filter === "pending" ? "active" : ""}
            onClick={() => setFilter("pending")}
        >
            Pendents
        </button>
        </div>
    );
}
