import {useNavigate } from "react-router-dom"

function Logout(props) {

    const Navigate = useNavigate();

    const Logout = () => {
        const tok = localStorage.getItem("token")
        localStorage.removeItem("token", tok)
        alert("you logout")
        Navigate("/home")
    }

    return (<>

        <form className="template">
            <h1>you want to logout?</h1>
            <button onClick={Logout}>yes</button>
            <button onClick={() => { Navigate("/home") }}>no</button>
        </form>
    </>)

}

export default Logout