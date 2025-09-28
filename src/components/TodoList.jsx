import { configs } from "eslint-plugin-react-refresh";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTodo,
  removeTodo,
  toggleTodo,
} from "../redux/features/todos/todoSlice";

export default function TodoList() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [text, setText] = useState("");

  const handleAddTask = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText("");
    }
  };

  const handleRemoveTask = (id) => {
    dispatch(removeTodo(id));
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <h2 className="text-xl font-bold">Todo List App</h2>
      <div className="flex space-x-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          type="text"
          placeholder="Add a todo"
          className="px-4 py-2 border border-gray-300 rounded text-gray-900 placeholder:text-gray-400"
        />
        <button
          onClick={handleAddTask}
          className="cursor-pointer px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded text-white border border-gray-300"
        >
          Add
        </button>
      </div>

      <div>
        <ul className="w-full max-w-md">
          {todos.length > 0 ? (
            todos.map((todo) => {
              return (
                <li
                  key={todo.id}
                  className="flex justify-start items-center px-4 py-2 border-b border-gray-200 space-x-4"
                >
                  <span
                    className={`cursor-pointer ${
                      todo.completed ? "line-through text-gray-500" : ""
                    }`}
                    onClick={() => dispatch(toggleTodo(todo.id))}
                  >
                    {todo.text}
                  </span>
                  <button
                    onClick={() => handleRemoveTask(todo.id)}
                    className="text-red-500 hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </li>
              );
            })
          ) : (
            <li>No Task Found</li>
          )}
        </ul>
      </div>
    </div>
  );
}
