import React from 'react';
import { CartProvider } from 'react-use-cart';

function About() {
  return (
    <CartProvider style={{ padding: '20px' }}>
      <h1>About Us</h1>
    </CartProvider>
  );
}

export default About;