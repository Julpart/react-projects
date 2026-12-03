//import UserName from "./UserName"
import UserContext from "../context/UserContext"
import { useContext } from "react"

function UserInfo() {
    const user = useContext(UserContext)

    return (
        //  <UserName>{value => <h1>{value}</h1>}</UserName>
        //  <UserContext.Consumer>
        //      {value => <h1>{value}</h1>}
        //  </UserContext.Consumer>
        <h1>{ user.user }</h1>
    )
}    

export default UserInfo