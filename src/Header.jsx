import React from 'react'
import reactLogo from './assets/react.svg'
import { Link, NavLink } from 'react-router-dom';

// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export const Header = () => {
  return (
     <>
       <nav className="navbar navbar-expand-lg">
  <div className="container">
    <a className="navbar-brand d-flex align-items-center" href="#">
      <img src="https://themewagon.github.io/foodwagon/v1.0.0/assets/img/gallery/logo.svg" alt="logo" width="40" className="me-2"/>
      <span> Restaurant</span>
    </a>
    <button className="navbar-toggler bg-light" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
        <NavLink className="nav-link" to="/">HOME</NavLink>

        </li>
        <li className="nav-item">
           <NavLink className="nav-link" to="/about">
                ABOUT
              </NavLink>
        </li>
        <li className="nav-item">
           <NavLink className="nav-link" to="/service">
                SERVICE
              </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/Food">
                MENU
              </NavLink>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
            PAGES
          </a>
            <ul className="dropdown-menu">
                <li><NavLink className="dropdown-item" to="/page1">Page 1</NavLink></li>
                <li><NavLink className="dropdown-item" to="/page2">Page 2</NavLink></li>
              </ul>
        </li>
        <li className="nav-item">
           <NavLink className="nav-link" to="/contact">
                CONTACT
              </NavLink>
        </li>
        <li className="nav-item ms-3">
          <button className="btn-book">BOOK A TABLE</button>
        </li>
      </ul>
    </div>
  </div>
</nav>
      </>
  )
}
