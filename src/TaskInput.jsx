import { useState } from "react";
import { FaPlus } from "react-icons/fa";

export default function TaskInput({ onAdd }) {
    const [text, setText] = useState("");

    function handleAdd() {
        if (text.trim() !== "") {
        onAdd(text);
        setText(""); 
        }
    }

    return (
        <div className="input-container">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Escriu una tasca..."
            />
            <button onClick={handleAdd}>
            <FaPlus /> Afegir
            </button>
        </div>
    );
}
