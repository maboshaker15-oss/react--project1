import React from "react";
import { CartProvider, useCart } from "react-use-cart";
import Navbar from "../navbar/navbar";
import { NavLink } from "react-router-dom";
function Cart(){
    const {items,updateItemQuantity,removeItem,totalItems,cartTotal,totalUniqueItems,emptyCart,isEmpty}=useCart()
    if(isEmpty){
        return(
            <div className="text-center">
                <img src="/images/images (1).png" width="300px"></img>
                <h4 className="text-center">Your Cart Is Empty....</h4>
            </div>
        )
    }
    return(
        <div>
         <div className="container">
          <div className="row">
           <div className="col-md-10 m-auto">
            <h3 className=" text-center">Details Of Your Products {totalUniqueItems}</h3>
            <h4 className="btn btn-danger" onClick={()=>emptyCart()}>Empty All</h4>
            <br></br>
            <table className="table table-dark text-center">
                <thead>
                    <tr>
                        <td>image</td>
                        <td>id</td>
                        <td>name</td>
                        <td>quantaty</td>
                        <td>price</td>
                        <td>operation</td>
                    </tr>
                </thead>
                <tbody>
                    {items.map((result)=>{
                      return(
                  
                        <tr> 
                            <td><img src={result.images[0]} style={{height:"100px"}}></img></td>
                            <td>{result.id}</td>
                            <td>{result.title}</td>
                            <td>{result.quantity}</td>
                            <td>{Math.ceil(result.price*result.quantity)}$</td>
                            <td >
                                <button className="btn btn-success" onClick={()=>updateItemQuantity(result.id,result.quantity+1)}>+</button>
                                <button className="btn btn-warning mx-2" onClick={()=>updateItemQuantity(result.id,result.quantity-1)}>-</button>
                                <button className="btn btn-danger" onClick={()=>removeItem(result.id)}>x</button>
                            </td>
                        </tr>
                      )
                    })}
                </tbody>
                <tfoot>
                    <tr>
                        <td > total</td>
                        <td>-----</td>
                        <td>-----</td>
                        <td >{totalItems}</td>
                        <td>{Math.ceil(cartTotal)}</td>
                        <td>< NavLink to="/products" className="btn btn-primary">contenue shoping</NavLink></td>
                    </tr>
                </tfoot>
            </table>
           </div>
          </div>
         </div>
        </div>
    )
}
function CartPage(){
    return(
        <CartProvider>
         <br></br>
         <Cart/>
        </CartProvider>
    )
}
export default CartPage