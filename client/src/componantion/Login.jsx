import React, { useState } from "react";
import { useNavigate } from "react-router-dom"
import TextField from '@mui/material/TextField';


function Login(props) {
    const [username, setUsername] = useState();
    const [password, setPassword] = useState();
    const Navigate = useNavigate();

    //login
    async function login(e) {
        e?.preventDefault()
        try {
            const user = { "username": username, "password": password }
            const res = await fetch("http://localhost:7002/api/auth/login", {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(user)
            })
            const data = await res.json();
            if (!data.accessToken)
                alert("forBidden....")
            else {
                localStorage.setItem("token", data.accessToken)
                alert("you enter!")
                Navigate("/shop")
            }
        }
        catch (error) {
            alert(JSON.parse(error.request.response).message)
        }

    }

    return (<>

        <form className="template">
            <TextField onChange={(e) => { setUsername(e.target.value) }} id="standard-basic" label="username" variant="standard" required></TextField>
            <TextField onChange={(e) => { setPassword(e.target.value) }} type="password" id="standard-basic" label="password" variant="standard" required></TextField>
            <br></br>
            <button onClick={login}>login</button>
            <button onClick={() => { Navigate("/enter") }}>back</button>
        </form>
    </>)

}

export default Login