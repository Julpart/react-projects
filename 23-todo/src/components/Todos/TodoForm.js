import {useState} from 'react'
import Button from '../UI/Button'
import styles from './TodoForm.module.css'

function TodoForm({ addTodo }) {
    const [text, setText] = useState('')
    const onSubmitHandler = (event) => {
        event.preventDefault()
        addTodo(text)
        setText('')
    }

    return (
        <form className={styles.form} onSubmit={ onSubmitHandler }>
            <input
                className={styles.input}
                placeholder="Enter new todo"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <Button type="submit">Submit</Button>
        </form>
    )
}

export default TodoForm
