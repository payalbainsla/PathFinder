import { useState } from "react";
import { Plus, Trash2, CheckCircle, Circle } from "lucide-react";

function TodoList({ earnBadge }) {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleAdd = () => {
    if (!inputValue.trim()) return;
    setTodos([
      ...todos,
      { id: Date.now(), text: inputValue.trim(), completed: false }
    ]);
    setInputValue("");
  };

 const handleToggle = (id) => {
  const updated = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  setTodos(updated);

  // 5 tasks complete hone pe badge
  const completedCount = updated.filter((t) => t.completed).length;
  if (completedCount >= 5) {
    earnBadge("task_crusher", 75);
  }
};

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white font-medium">Today's Tasks</h2>
        {todos.length > 0 && (
          <p className="text-gray-500 text-xs">
            {completedCount}/{todos.length} done
          </p>
        )}
      </div>

      {/* Input */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Add a study task..."
          className="flex-1 bg-[#0F0B1A] text-white border border-white/10 rounded-lg px-4 py-2 text-sm placeholder:text-gray-600 outline-none focus:border-[#7F77DD]/50"
        />
        <button
          onClick={handleAdd}
          className="bg-[#7F77DD] text-white px-4 py-2 rounded-lg"
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Todo list */}
      {todos.length === 0 ? (
        <p className="text-gray-500 text-sm text-center py-4">
          No tasks yet — add your study goals for today!
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.05]"
            >
              <button onClick={() => handleToggle(todo.id)}>
                {todo.completed
                  ? <CheckCircle size={18} color="#4ade80" />
                  : <Circle size={18} color="#6B7280" />
                }
              </button>
              <p className={`flex-1 text-sm ${
                todo.completed
                  ? "text-gray-500 line-through"
                  : "text-gray-300"
              }`}>
                {todo.text}
              </p>
              <button onClick={() => handleDelete(todo.id)}>
                <Trash2 size={14} color="#6B7280" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Clear completed */}
      {completedCount > 0 && (
        <button
          onClick={() => setTodos(todos.filter((t) => !t.completed))}
          className="text-gray-500 text-xs mt-3 hover:text-gray-300"
        >
          Clear completed ({completedCount})
        </button>
      )}
    </div>
  );
}

export default TodoList;