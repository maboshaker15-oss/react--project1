import React, { useContext, useEffect, useState } from "react";
import Navbar from "../navbar/navbar";
import axios from "axios";
import { apiValue } from "../data/ApiData";
import { NavLink, useParams } from "react-router-dom";
function Details(){
    const {details}=useParams()
    const index=details-1;
    const data=useContext(apiValue);
    return(
        <div>
            
            <div className="container">
              {data.lengh==0? null :(
                <div className="row">
                   <div className="col-md-6">
                    <img src={data[index].images[0]} className="w-100"></img>
                   </div>
                   <div className="col-md-6 mt-5 pt-5">
                    <h5 className="mt3">name:{data[index].title}</h5>
                    <h5 className="mt3">brand:{data[index].brand}</h5>
                    <h5 className="mt3">category:{data[index].category}</h5>
                    <h5 className="mt3">stock:{data[index].stock}</h5>
                    <h5 className="mt3">discound:{data[index].discountPresentage}</h5>
                    <h5 className="mt3">rating:{data[index].rating}</h5>
                    <h5 className="mt3">price:{data[index].price}</h5>
                    <h5 className="mt3">id:{data[index].id}</h5>
                    <NavLink to="/products" className="btn btn-dark form-center">contenue shoping</NavLink>
                   </div>
                </div>
              )}
            </div>
        </div>
    )
}
export default Details;