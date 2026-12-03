import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';

import './App.css';
import TodoForm from './components/Todos/TodoForm';
import TodoList from './components/Todos/TodoList';
import TodosActions from './components/Todos/TodosActions';

function App() {
  const [todos, setTodos] = useState([]);

  const addTodoHandler = (text) => {
      const newTodo = {
          text: text,
          isCompleted: false,
          id: uuidv4()
      };
      setTodos([...todos, newTodo]);
  }

  const deleteTodoHandler = (index) => {
      setTodos(todos.filter((todo) => todo.id !== index));
  }

  const toggleTodoHandler = (index) => {
      setTodos(todos.map((todo) => {
          return todo.id === index ? {...todo, isCompleted: !todo.isCompleted} : {...todo};
      }))
  }

  const resetTodosHandler = () => {
        setTodos([]);
  }

  const deleteCompletedTodosHandler = () => {
      setTodos(todos.filter((todo) => !todo.isCompleted));
  }

  const completedTodosCount = todos.filter((todo) => todo.isCompleted).length;
  const completedTodosWord = completedTodosCount === 1 ? 'todo' : 'todos';

  return (
    <div className="App">
      <h1>Todo app</h1>
      <TodoForm addTodo={addTodoHandler}/>
      <TodosActions todosCount={todos.length} completedTodosExist={!!completedTodosCount} resetTodos={resetTodosHandler} deleteCompletedTodos={deleteCompletedTodosHandler}/>
      <TodoList todos={todos} deleteTodo={deleteTodoHandler} toggleTodo={toggleTodoHandler}/>
      {completedTodosCount > 0 && <h2 className="completedTodos">{`Вы завершили ${completedTodosCount} ${completedTodosWord}`}</h2>}
    </div>
  );
}

export default App;
