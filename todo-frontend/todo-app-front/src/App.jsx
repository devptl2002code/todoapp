import AddToDo from "./components/AddToDo";
import ThemeToggle from "./components/ThemeToggle";
import TodoTable from "./components/TodoTable";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-300 to-green-200 dark:from-gray-800 dark:to-gray-500 p-8 transition-colors duration-300">
      <div className="max-w-8xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold text-purple-800 dark:text-purple-300">
            React TODO App
          </h1>
          <ThemeToggle />
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          <div className="bg-white dark:bg-gray-900 text-black dark:text-white rounded-2xl shadow-lg p-8 transition-transform hover:scale-[1.02] md:w-1/4">
            <h2 className="text-2xl font-semibold text-indigo-700 dark:text-indigo-300 mb-4 border-b border-indigo-300 pb-2">
              Add New Task
            </h2>
            <AddToDo />
          </div>

          <div className="bg-white dark:bg-gray-900 text-black dark:text-white rounded-2xl shadow-lg p-8 transition-transform hover:scale-[1.02] md:w-3/4">
            <h2 className="text-2xl font-semibold text-indigo-700 dark:text-indigo-300 mb-4 border-b border-indigo-300 pb-2">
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
