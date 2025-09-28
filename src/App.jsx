import "./App.css";
import Preferences from "./components/Preferences";
import TodoList from "./components/TodoList";

function App() {
  return (
    <div className="flex flex-col items-center min-h-screen justify-center">
      <TodoList />
      <Preferences />
    </div>
  );
}

export default App;
