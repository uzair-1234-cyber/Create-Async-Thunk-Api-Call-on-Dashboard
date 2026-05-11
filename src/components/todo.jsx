import { useState } from "react";
import { useDispatch } from "react-redux";
import { getTodos } from "../features/auth/todothunk";

function Todohal() {

  const [tasks, setTasks] = useState([]);

  const dispatch = useDispatch();

  const handleAddTask = async () => {

    const data = await dispatch(getTodos());

    console.log(data.payload);

    setTasks(data.payload);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6">

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Todo App
            </h1>

            <p className="text-gray-500 text-sm mt-1">
              Manage your daily tasks easily
            </p>
          </div>

          <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-xl font-bold">
            U
          </div>
        </div>

        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Add a new task..."
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none"
          />

          <button
            onClick={handleAddTask}
            className="bg-black text-white px-5 rounded-xl"
          >
            Add
          </button>
        </div>

        <div className="space-y-4">

          {tasks.map((todo) => (

            <div
              key={todo.id}
              className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-2xl p-4"
            >
              <div className="flex items-center gap-3">

                <input
                  type="checkbox"
                  checked={todo.completed}
                  readOnly
                  className="w-5 h-5"
                />

                <p
                  className={
                    todo.completed
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }
                >
                  {todo.todo}
                </p>

              </div>

              <button className="text-red-500 font-semibold">
                Delete
              </button>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Todohal;