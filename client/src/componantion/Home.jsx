import React, { useEffect, useState } from "react";
import axios from 'axios'
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Unstable_Grid2';

function Home(props) {

    const [products, setProducts] = useState([]);

    //הצגת כל המוצרים
    async function getAllProducts() {
        try {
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


    return (<>
        <div className="gif">
            <img className="imggif" width="450px" height="450px" src={`/image/star.gif`} />
            <img className="imggif" width="700px" height="450px" src={`/image/סרטון.gif`} />
            <img className="imggif" width="450px" height="450px" src={`/image/star.gif`} />
        </div>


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
                        {products.map((e,index) => {
                            return <div key={index} className="picts">
                                <img width="100px" height="100px" src={`/image/${e.picture}`} />
                                <Accordion>
                                    <AccordionSummary
                                        expandIcon={<ArrowDropDownIcon />}
                                        aria-controls="panel2-content"
                                        id="panel2-header"
                                    >
                                        <Typography></Typography>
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
export default Home

