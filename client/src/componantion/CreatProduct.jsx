import React, { useState } from "react";
import { useNavigate } from "react-router-dom"
import axios from 'axios'
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
function CreatProduct(props) {

    const [name, setName] = useState();
    const [code, setCode] = useState();
    const [company, setCompany] = useState();
    const [price, setPrice] = useState();
    const [inStock, setInStock] = useState();
    const [type, setType] = useState();
    const [picture, setPicture] = useState();

    const Navigate = useNavigate();

    //יצירת מוצר
    async function creatProduct(e) {
        e.preventDefault()
        const product = { "name": name, "code": code, "company": company, "price": price, "inStock": inStock, "type": type, "picture": picture }
        try {
            const tok = localStorage.getItem("token")
            if (!tok) {
                alert("you can't do changs")
                Navigate("/home")
            }
            else {
                const headers = { 'authorization': `Bearer ${tok}` }
                const res = await axios.post("http://localhost:7002/api/products", product, { headers })
                const data = (res.data)
                alert(data.message)
            }
        }
        catch (error) {
            alert(JSON.parse(error.request.response).message)
        }
    }

    return (<>
        <form className="template">
            <TextField onChange={(e) => { setName(e.target.value) }} id="standard-basic" label="name" variant="standard" required></TextField>
            <TextField onChange={(e) => { setCode(e.target.value) }} id="standard-basic" label="code" variant="standard" required></TextField>
            <TextField onChange={(e) => { setCompany(e.target.value) }} id="standard-basic" label="company" variant="standard" required></TextField>
            <TextField onChange={(e) => { setPrice(e.target.value) }} type="number" id="standard-basic" label="price" variant="standard" required></TextField>
            <TextField onChange={(e) => { setPicture(e.target.value) }} id="standard-basic" label="picture" variant="standard" required></TextField>


            <FormControl variant="standard" sx={{ m: 1, minWidth: 199 }}>
                <InputLabel id="demo-simple-select-standard-label">inStock</InputLabel>
                <Select
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    value={inStock}
                    onChange={(e) => { setInStock(e.target.value) }}
                    label="type"
                >

                    <MenuItem value={true}>true</MenuItem>
                    <MenuItem value={false}>false</MenuItem>

                </Select>
            </FormControl>

            <FormControl variant="standard" sx={{ m: 1, minWidth: 199 }}>
                <InputLabel id="demo-simple-select-standard-label">type</InputLabel>
                <Select
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    value={type}
                    onChange={(e) => { setType(e.target.value) }}
                    label="type"
                >

                    <MenuItem value={"bed"}>bed</MenuItem>
                    <MenuItem value={"carry"}>carry</MenuItem>
                    <MenuItem value={"toy"}>toy</MenuItem>
                    <MenuItem value={"dummy"}>dummy</MenuItem>
                    <MenuItem value={"bottle"}>bottle</MenuItem>
                    <MenuItem value={"hygiene"}>hygiene</MenuItem>
                    <MenuItem value={"miscellaneous"}>miscellaneous</MenuItem>

                </Select>
            </FormControl>

            <br></br>
            <button onClick={creatProduct}>add</button>

            <button onClick={() => { Navigate("/Product") }}>back</button>
        </form>
    </>)
}

export default CreatProduct