import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"
import DeleteIcon from '@mui/icons-material/Delete';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Unstable_Grid2';
import axios from 'axios'

function Basket(props) {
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
            else {
                const headers = { 'authorization': `Bearer ${tok}` }
                const res = await axios.get("http://localhost:7002/api/baskets", { headers })
                setProducts(res.data)
            }
        }
        catch (error) {
            alert(JSON.parse(error.request.response).message)
        }
    }

    useEffect(() => {
        getAllProducts()
    }, [])

    const deleeteFromBasket = async (id) => {
        try {
            const tok = localStorage.getItem("token")
            if (!tok) {
                alert("you can't do changs")
                Navigate("/home")
            }
            else {
                const headers = { 'authorization': `Bearer ${tok}` }
                const res = await axios.delete(`http://localhost:7002/api/baskets/${id}`, { headers })
                alert("you delete product from your basket")
                getAllProducts()
            }
        }
        catch (error) {
            alert(JSON.parse(error.request.response).message)
        }
    }


    return (<>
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
                                <img width="100px" height="100px" src={`/image/${event.product.picture}`} />
                                <Accordion>
                                    <AccordionSummary
                                        expandIcon={<ArrowDropDownIcon />}
                                        aria-controls="panel2-content"
                                        id="panel2-header"
                                    >
                                        <Typography>
                                            <IconButton aria-label="delete" onClick={() => { deleeteFromBasket(event._id) }}>
                                                <DeleteIcon />
                                            </IconButton>
                                        </Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <Typography>
                                            <h5 style={{ color: "gray" }}> {event.product.company}  {event.product.name} <br></br> code: {event.product.code} | ₪{event.product.price}</h5>
                                        </Typography>
                                    </AccordionDetails>
                                </Accordion>
                            </div>
                        })}
                    </>
                    : <></>}
            </Grid>
        </Box>
    </>
    )





}
export default Basket