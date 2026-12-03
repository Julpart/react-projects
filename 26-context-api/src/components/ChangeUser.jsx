import UserContext from "../context/UserContext"
import { useContext, useState } from 'react'

function ChangeUser() {
    const {user, setUser} = useContext(UserContext)
    const [newName, setNewName] = useState(user)

    function handleSubmit(event) {
        event.preventDefault()
        setUser(newName)
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                aria-label="User name"
                value={newName}
                onChange={(event) => setNewName(event.target.value)}
            />
            <button type="submit">ChangeUser</button>
        </form>
    )
}

export default ChangeUser