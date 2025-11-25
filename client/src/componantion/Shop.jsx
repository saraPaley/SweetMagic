import React, { useEffect, useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import IconButton from '@mui/material/IconButton';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Unstable_Grid2';


function Shop(props) {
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

    useEffect(() => {
        getAllProducts()
    }, [])


    //הוספה לסל
    async function addToBasket(product) {
        const products = { "product": product._id }
        try {
            const tok = localStorage.getItem("token")
            if (!tok) {
                alert("you must Sign Up")
                Navigate("/home")
            }
            else {
                const headers = { 'authorization': `Bearer ${tok}` }
                const res = await axios.post("http://localhost:7002/api/baskets", products, { headers })
                const data = (res.data)
                alert(data.message)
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
                        {products.map((e) => {
                            return <div className="picts">
                                <img width="100px" height="100px" src={`/image/${e.picture}`} />
                                <Accordion>
                                    <AccordionSummary
                                        expandIcon={<ArrowDropDownIcon />}
                                        aria-controls="panel2-content"
                                        id="panel2-header"
                                    >
                                        <Typography><IconButton onClick={() => { addToBasket(e) }} color="primary" aria-label="add to shopping cart">
                                            <AddShoppingCartIcon />
                                        </IconButton></Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <Typography>
                                            <h5 style={{ color: "gray" }}> {e.company}  {e.name} <br></br> code: {e.code} | ₪{e.price}</h5>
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
export default Shop

