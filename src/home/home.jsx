import React from 'react';
import { useNavigate } from 'react-router-dom';
function Home() {
     const navigate=useNavigate();
  return (
    <div className='text-center'>
      <h1 className='mt-5' >Welcome to my web site</h1>
      <button  className='btn btn-dark btn-lg w-50  mg-auto mt-5' onClick={()=>navigate("/products")}>products</button>
    </div>
  );
}

export default Home;