import AddTodo from "./components/AddToDo";
import TodoList from "./components/TodoList";
import TodoTable from "./components/TodoTable";

function App() {
  return (
    <div>
      <h1>TODO App</h1>
      <AddTodo />
      <TodoList />
      <TodoTable />
    </div>
  );
}

export default App;
