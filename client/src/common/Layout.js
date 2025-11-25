import { Outlet } from "react-router-dom"
import {useNavigate } from "react-router-dom"
import Button from '@mui/material/Button';


const Layout = () => {

    const Navigate = useNavigate()

    return <div className="page">
        <header>
            <img width="200px" height="200px" src={`/image/sweet Magic.gif`} />

            <Button className="buttonNav" style={{ color: "rgb(250,193,169)", fontSize: "25px"}} onClick={() => { Navigate("/home") }} size="small">home</Button>
            <Button className="buttonNav" style={{ color: "rgb(250,193,169)" , fontSize: "25px" }} onClick={() => { Navigate("/shop") }} size="small">shop</Button>
            <Button className="buttonNav" style={{ color: "rgb(250,193,169)" , fontSize: "25px"}} onClick={() => { Navigate("/enter") }} size="small">enter</Button>
            <Button className="buttonNav" style={{ color: "rgb(250,193,169)" , fontSize: "25px"}} onClick={() => {
                const tok = localStorage.getItem("token")
                if (!tok) {
                    alert("you must Sign Up")
                    Navigate("/home")
                }
                else Navigate("/logout") }} size="small">Logout </Button>
            <Button className="buttonNav" style={{ color: "rgb(250,193,169)" , fontSize: "25px"}} onClick={() => { Navigate("/basket") }} size="small">basket </Button>
            <Button className="buttonNav" style={{ color: "rgb(250,193,169)" , fontSize: "25px"}} onClick={() => { Navigate("/product") }} size="small">product</Button>
        </header>
        <main>
            <Outlet />
        </main>
    </div>
}
export default Layout

