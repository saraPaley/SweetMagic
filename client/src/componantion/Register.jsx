import React, { useState } from "react";
import {useNavigate } from "react-router-dom"
import TextField from '@mui/material/TextField';


function Register(props) {
    const [username, setUsername] = useState();
    const [password, setPassword] = useState();
    const [name, setName] = useState();
    const [email, setEmail] = useState();
    const [phone, setPhone] = useState();
    const Navigate = useNavigate();

    //register
    async function register(e) {
        e.preventDefault()
        try {
            const user = { "username": username, "password": password, "name": name, "email": email, "phone": phone }
            const res = await fetch("http://localhost:7002/api/auth/register", {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(user)
            })
            const data = await res.json();
            alert(data.message)
            if (data.message == `${user.username} you sign up`) {
                Navigate("/login")
            }
        }
        catch (error) {
            alert(JSON.parse(error.request.response).message)
        }

    }

    return (<>
        <form className="template">
            <TextField onChange={(e) => { setUsername(e.target.value) }}  id="standard-basic" label="username" variant="standard" required></TextField>
            <TextField onChange={(e) => { setPassword(e.target.value) }} type="password" id="standard-basic" label="password" variant="standard" required></TextField>
            <TextField onChange={(e) => { setName(e.target.value) }} id="standard-basic" label="full name" variant="standard" required></TextField>
            <TextField type="email" onChange={(e) => { setEmail(e.target.value) }}  id="standard-basic" label="email" variant="standard"></TextField>
            <TextField onChange={(e) => { setPhone(e.target.value) }} id="standard-basic" label="phone" variant="standard"></TextField>
            <br></br>
            <button onClick={register}>register</button>
            <button onClick={() => { Navigate("/enter") }}>back</button>

        </form>


    </>)

}

export default Register