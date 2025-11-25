import logo from './logo.svg';
import './App.css';
import Register from './componantion/Register';
import Login from './componantion/Login';
import Product from './componantion/Product';
import {Routes, Route } from 'react-router-dom';
import Home from './componantion/Home';
import Basket from './componantion/Basket';
import Shop from './componantion/Shop';
import CreatProduct from './componantion/CreatProduct';
import UpdateProduct from './componantion/UpdateProduct';
import Enter from './componantion/Enter';
import Logout from './componantion/Logout';
import Layout from './common/Layout';


function App() {             
  return (
    <Routes>
      <Route path='/' element={<Layout></Layout>}>
      <Route index element={<Home></Home>}></Route>
      <Route path='/register' element={<Register></Register>}></Route>
      <Route path='/product' element={<Product></Product>}></Route>
      <Route path='/login' element={<Login></Login>}></Route>
      <Route path='/home' element={<Home></Home>}></Route>
      <Route path='/basket' element={<Basket></Basket>}></Route>
      <Route path='/shop' element={<Shop></Shop>}></Route>
      <Route path='/creatProduct' element={<CreatProduct></CreatProduct>}></Route>
      <Route path='/enter' element={<Enter></Enter>}></Route>
      <Route path='/updateProduct/:id' element={<UpdateProduct></UpdateProduct>}></Route>
      <Route path='/logout' element={<Logout></Logout>}></Route>

      </Route>
    </Routes>
      );
}
export default App;
