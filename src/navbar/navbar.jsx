import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from 'react-use-cart';

const Navbar = () => {
  const {totalItems}=useCart();
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3 sticky-top">
      <div className="container px-5">
        <Link className="navbar-brand fw-bold fs-4" to="/" style={{ color: '#212529' }}>
          Start Bootstrap
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarResponsive"
          aria-controls="navbarResponsive"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarResponsive">
          <ul className="navbar-nav ms-auto my-2 my-lg-0">
            <li className="nav-item">
              <Link className="nav-link me-lg-3 text-dark" to="/home">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link me-lg-3 text-dark" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-dark" to="/products">
                Products
              </Link>
            </li>
            <li className="nav-item">
             
            </li>
            <li className="nav-item">
              <Link className="nav-link text-dark" to="/cart">
                <i class="fa-solid fa-cart-shopping mx-2"></i>{totalItems}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;