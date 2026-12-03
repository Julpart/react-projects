import Button from '../UI/Button'
import { RiDeleteBin2Line, RiRefreshLine } from 'react-icons/ri'
import styles from './TodosActions.module.css'

function TodosActions({ todosCount, completedTodosExist, resetTodos, deleteCompletedTodos }) {
    if (!todosCount) return null

    return (
        <div className={styles.todosActionsContainer}>
            <Button onClick={resetTodos} title="Reset Todos"><RiRefreshLine /></Button>
            <Button onClick={deleteCompletedTodos} disabled={!completedTodosExist} title="Clear Completed Todos"><RiDeleteBin2Line /></Button>
        </div>
    )
}

export default TodosActions;
