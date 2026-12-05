import axios from "axios";
import React, { useState, useEffect, useContext } from "react";
import Navbar from "../navbar/navbar";
import { NavLink } from "react-router-dom";
import { apiValue } from "../data/ApiData";
import { CartProvider, useCart } from "react-use-cart";
function Page() {
    const data = useContext(apiValue)
    const [search, setSearch] = useState(0)
    const getDAta = (event) => {
     setSearch(event.target.value)
    }
    const {addItem}=useCart()
    return (
        <CartProvider>
            <br></br>
            <div className="container">
                <div className="row">
                    <div className="col-md-10 m-auto">
                        <input onChange={getDAta} type="text" className="mb-5 form-control" placeholder="search.."></input>
                    </div>
                    {data.map((item) => {
                        return search == 0 ? (
                            <div key={item.id} className="col-md-4 text-center mb-5 ">
                                <div className="card h-100 text-center shadow-sm">
                                    <img src={item.images[0]} className="w-100"></img>
                                    <h5>name:{item.title}</h5>
                                    <h6>price:{item.price}$</h6>
                                    <h6>id:{item.id}</h6>
                                    <NavLink to={`/details/${item.id}`} className="btn btn-dark form-control"><i class="fa-solid fa-eye mx-2"></i> details  </NavLink>
                                    <button onClick={()=>addItem(item)} className="btn btn-dark form-control my-2"><i class="fa-solid fa-cart-shopping mx-2"></i>Add To Cart</button>
                                </div>

                            </div>
                        ) : item.id == search || item.title.toLowerCase().includes(search.toLowerCase()) ? (
                            <div key={item.id} className="col-md-4 text-center mb-5 ">
                                <div className="card h-100 text-center shadow-sm">
                                    <img src={item.images[0]} className="w-100"></img>
                                    <h5>name:{item.title}</h5>
                                    <h6>price:{item.price}$</h6>
                                    <h6>id:{item.id}</h6>
                                </div>

                            </div>
                        ) : null
                    })}
                </div>
            </div>
        </CartProvider>
    )
}
function PrductPage() {
    return (
        <CartProvider>
            <br></br>
            <br></br>
            <Page />
        </CartProvider>
    )
}
export default PrductPage;