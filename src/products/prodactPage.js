import axios from "axios";
import React, {useState,useEffect} from "react";

function PrductPage(){
    const[text,setText]=useState([])
    useEffect(()=>{
        axios.get("https://dummyjson.com/products")
        .then((product)=>{
            setText(product.data.products)
        })
    },[])
    return(
     <div>
        
        <br></br>
         <div className="container">
            <div className="row">
                 {text.map((item)=>{
                     return(
                        <div key={item.id} className="col-md-4 text-center mb-5 ">
                            <div className="card h-100 text-center shadow-sm">
                            <img src={item.images[0]} className="w-100"></img>
                            <h5>name:{item.title}</h5>
                            <h6>price:{item.price}$</h6>
                            <h6>id:{item.id}</h6>
                            </div>
                            
                        </div>
                     )
                 })}
            </div>
         </div>
     </div>
    )
}
export default PrductPage