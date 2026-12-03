import './App.css';
import {useEffect, useState} from "react";

function App() {
  const [todo, setTodo] = useState(null)

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
        .then(res => res.json())
        .then(data => setTodo(data))
  }, []);

  console.log('rendered')

  return (
    <div className="App">
      <h1>{todo && todo.title}</h1>
    </div>
  );
}

export default App;
