import React, { useEffect, useState } from "react";
import {useNavigate, useParams } from "react-router-dom"
import axios from 'axios'
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

function UpdateProduct(props) {

    const { id } = useParams("");
    const [name, setName] = useState("");
    const [code, setCode] = useState("");
    const [company, setCompany] = useState("");
    const [price, setPrice] = useState(0);
    const [inStock, setInStock] = useState(true);
    const [type, setType] = useState("");
    const [picture, setPicture] = useState("");

    const Navigate = useNavigate();

    async function getProducts() {
        try {
            const res = await axios.get(`http://localhost:7002/api/products/${id}`)
            setName(res.data.name)
            setCode(res.data.code)
            setCompany(res.data.company)
            setPrice(res.data.price)
            setInStock(res.data.inStock)
            setType(res.data.type)
            setPicture(res.data.picture)
        }
        catch (error) {
            alert(JSON.parse(error.request.response).message)
        }
    }

    useEffect(() => {
        getProducts()
    }, [])


    //עדכון מוצר
    async function updateProduct(e) {
        e.preventDefault()
        const product = { "_id": id, "name": name, "code": code, "company": company, "price": price, "inStock": inStock, "type": type, "picture": picture }
        try {
            const tok = localStorage.getItem("token")
            if (!tok) {
                alert("you can't do changs")
                Navigate("/home")
            }
            else {
                const headers = { 'authorization': `Bearer ${tok}` }
                const res = await axios.put("http://localhost:7002/api/products", product, {headers})
                alert("update!")
            }
        }
        catch (error) {
            alert(JSON.parse(error.request.response).message)
        }
    }

    return (<>
        <form className="template">
            <TextField value={name} onChange={(e) => { setName(e.target.value) }} id="standard-basic" label="name" variant="standard" ></TextField>
            <TextField value={code} onChange={(e) => { setCode(e.target.value) }} id="standard-basic" label="code" variant="standard" ></TextField>
            <TextField value={company} onChange={(e) => { setCompany(e.target.value) }} id="standard-basic" label="company" variant="standard" ></TextField>
            <TextField value={price} onChange={(e) => { setPrice(e.target.value) }} type="number" id="standard-basic" label="price" variant="standard" ></TextField>
            <TextField value={picture} onChange={(e) => { setPicture(e.target.value) }} id="standard-basic" label="picture" variant="standard" ></TextField>

            <FormControl variant="standard" sx={{ m: 1, minWidth: 199 }}>
                <InputLabel id="demo-simple-select-standard-label">inStock</InputLabel>
                <Select
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    value={inStock}
                    onChange={(e) => {setInStock(e.target.value) }}
                    label="inStock"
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
            <button onClick={updateProduct}>update</button>
            <button onClick={() => { Navigate("/Product") }}>back</button>
        </form>
    </>)
}

export default UpdateProduct