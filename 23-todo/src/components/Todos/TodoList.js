import Todo from './Todo'
import styles from './TodoList.module.css'

function TodoList({ todos, deleteTodo }) {
    if (!todos?.length) {
        return <h2 className={styles.empty}>Задач пока нет</h2>;
    }

    return (
        <div className={styles.list}>
            {todos.map((todo, index) => <Todo key={index} todo={todo} index={index} deleteTodo={deleteTodo} />)}
        </div>
    )
}

export default TodoList
