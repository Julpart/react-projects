import styles from './Todo.module.css'
import { RiTodoFill } from 'react-icons/ri'

function Todo({ todo, index, deleteTodo }) {
    return (
        <div className={styles.todo}>
            <RiTodoFill className={styles.icon} />
            <h3 className={styles.text} onDoubleClick={() => deleteTodo(index)}>{todo}</h3>
        </div>
    )
}

export default Todo
