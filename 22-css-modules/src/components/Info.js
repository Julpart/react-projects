import './Info.css'
import styles from './Info.module.css'

function Info() {
    return (
        <div className={styles.info}>
            <h1>Info Component</h1>
            <h2>H2 text</h2>
            <button  className={styles.myOtherButton}>Click me</button>
        </div>
    )
}

export default Info;