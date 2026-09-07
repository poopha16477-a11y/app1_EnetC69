import React from "react";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import './navlink.css'
// ตรวจสอบชื่อไฟล์ './products' ด้านล่างให้ตรงกับชื่อไฟล์จริงในโฟลเดอร์ของคุณ
import Product from './products' 
import Home from './home'
import Member from './member'

export default function Router3() {
    return(
        <BrowserRouter>
            <nav className="nav">
            <NavLink to='/' className={({isActive})=>isActive ? 'active' : 'menu'} style={({isActive})=>{
                return{
                    fontWeight: isActive ? "bold":""
                };
            }}>Home</NavLink> -&nbsp;
            <NavLink to='/products' className={({isActive})=>isActive ? 'active' : 'menu'}>Products</NavLink> -&nbsp;
            <NavLink to='/member' className={({isActive})=>isActive ? 'active' : 'menu'}>Member</NavLink> -&nbsp;
            <NavLink to='/contact' className={({isActive})=>isActive ? 'active' : 'menu'}>Contact</NavLink>
            </nav>

            <Routes>
                <Route path="/" element={<Home/>} />
               
                <Route path="/products" element={<Product/>}/>
                <Route path="/member" element={<Member/>} />
                <Route path="/contact" element={<div style={{textAlign:'center'}}>Contact Page</div>} />
               
                <Route path="*" element={<div style={{textAlign:'center'}}> Error 404 Not Found</div>}/>
            </Routes>
        </BrowserRouter>
    )
}