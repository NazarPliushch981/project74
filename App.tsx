import Profile from "./Profile";
import Tasks from "./Tasks";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Student dashboard</h1>
      <Profile />
      <Tasks />
    </div>
  );
}

export default App;
