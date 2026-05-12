import { useContext } from "react"
import { UserContext } from "../App"
function Header(props){
   //  console.log(props);
   let {user : {name}} = useContext(UserContext)

    return (
        <header>
            <h1>Todo List - {name}</h1>
        </header>
     
    )
}
export default Header