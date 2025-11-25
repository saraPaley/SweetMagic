import {useNavigate } from "react-router-dom"
function Enter(props) {
    const Navigate = useNavigate();
    return (<>
        <form className="template">
            <button onClick={() => { Navigate("/login") }}>Login</button>
            <button onClick={() => { Navigate("/register") }}>Register</button>
        </form>
    </>)
}
export default Enter