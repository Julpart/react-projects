import Todo from './Todo'
import styles from './TodoList.module.css'

function TodoList({ todos, deleteTodo, toggleTodo }) {
    if (!todos?.length) {
        return <h2 className={styles.empty}>Задач пока нет</h2>;
    }

    return (
        <div className={styles.list}>
            {todos.map((todo) => <Todo key={todo.id} todo={todo} deleteTodo={deleteTodo} toggleTodo={toggleTodo} />)}
        </div>
    )
}

export default TodoList
