import AddToDo from "./components/AddToDo";
import TodoTable from "./components/TodoTable";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-100 via-purple-100 to-blue-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-extrabold text-center text-indigo-800 mb-12 drop-shadow-md">
          React TODO App
        </h1>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 w-full md:w-1/3">
            <h2 className="text-2xl font-semibold text-indigo-700 mb-4 border-b pb-2">
              Add New Task
            </h2>
            <AddToDo />
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 w-full md:w-2/3">
            <h2 className="text-2xl font-semibold text-indigo-700 mb-4 border-b pb-2">
              Task List
            </h2>
            <TodoTable />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
