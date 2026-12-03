import { useContext } from "react"
import UserContext from "../context/UserContext"

function UserName({ children }) {
    const name = useContext(UserContext)
    return children(name)
}

export default UserName
