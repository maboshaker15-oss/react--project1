import axios from "axios";
import React, {  createContext, useEffect, useState } from "react";
const apiValue =createContext()
function ApiData ({children}){
    const [text,setText]=useState([])
    useEffect(()=>{
        axios.get("https://dummyjson.com/products")
        .then((result)=>{
            setText(result.data.products);
        })
    },[])
    return(
      <apiValue.Provider value={text}>
        {children}
      </apiValue.Provider>
    )
}
export  {ApiData,apiValue}