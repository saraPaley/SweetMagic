import React, { useEffect, useState } from "react";
import {useNavigate } from "react-router-dom"
import axios from 'axios'
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Unstable_Grid2';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import ModeEditOutlineIcon from '@mui/icons-material/ModeEditOutline';
import AddBoxIcon from '@mui/icons-material/AddBox';

function Product(props) {

    const [products, setProducts] = useState([]);

    const Navigate = useNavigate();

    //הצגת כל המוצרים
    async function getAllProducts() {

        try {
            const tok = localStorage.getItem("token")
            if (!tok) {
                alert("you must Sign Up")
                Navigate("/home")
            }
            const res = await axios.get("http://localhost:7002/api/products")
            setProducts(res.data)
        }
        catch (error) {
            alert(JSON.parse(error.request.response).message)
        }
    }

    //מחיקת מוצר
    const deleteProduct = async (id) => {
        try {
            const tok = localStorage.getItem("token")
            if (!tok) {
                alert("you can't do changs")
                Navigate("/home")
            }
            else {
                const headers = { 'authorization': `Bearer ${tok}` }
                const res = await axios.delete(`http://localhost:7002/api/products/${id}`, { headers })
                const data = (res.data)
                alert(data)
                Navigate("/product")
            }
        }
        catch (error) {
            alert(JSON.parse(error.request.response).message)
        }
    }

    useEffect(() => {
        getAllProducts()
    },[])

    return (<>
        <form >
            <br></br>
            <button onClick={() => { Navigate("/creatProduct") }}><AddBoxIcon></AddBoxIcon><br></br>add product</button>
        </form>
        <br></br>
        <Box sx={{ flexGrow: 2, paddingLeft: "12%", paddingTop: 15, paddingRight: "10%" }}>
            <Grid
                container
                spacing={30}
                textAlign={"center"}
                sx={{
                    '--Grid-borderWidth': '1px',
                    borderColor: 'divider',
                    '& > div': {
                        borderTop: 'var(--Grid-borderWidth) solid',
                        borderLeft: 'var(--Grid-borderWidth) solid',
                        borderRight: 'var(--Grid-borderWidth) solid',
                        borderBottom: 'var(--Grid-borderWidth) solid',
                        borderColor: 'divider',
                    },
                }}
            >
                {products ?
                    <>
                        {products.map((event, index) => {
                            return <div key={index} className="picts">
                                <img width="100px" height="100px" src={`/image/${event.picture}`} />
                                <Accordion>
                                    <AccordionSummary
                                        expandIcon={<ArrowDropDownIcon />}
                                        aria-controls="panel2-content"
                                        id="panel2-header"
                                    >
                                        <Typography>
                                            <IconButton onClick={() => { Navigate(`/updateProduct/${event._id}`) }}><ModeEditOutlineIcon></ModeEditOutlineIcon></IconButton>
                                            <IconButton onClick={() => { deleteProduct(event._id) }}><DeleteIcon /></IconButton>
                                        </Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <Typography>
                                            <h5 style={{ color: "gray" }}> {event.company}  {event.name} <br></br> code: {event.code} | ₪{event.price}</h5>
                                        </Typography>
                                    </AccordionDetails>
                                </Accordion>
                            </div>
                        })}
                    </>
                    : <></>}
            </Grid>
        </Box>

    </>)

}

export default Product