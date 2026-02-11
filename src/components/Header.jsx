import logo from "./../assets/img/logo.svg";
import account from "./../assets/img/account.svg";
import heart from "./../assets/img/heart.svg";
import cart from "./../assets/img/cart.svg";
import loupe from "./../assets/img/loupe.svg";

import { useState } from "react";
import { NavLink, BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";

const Header = ( { filterText, setFilterText } ) => {

    return (
        <>
            <header className="header">
                <div className="info">
                    <div className="container header__top">
                        <a href="#!" className="header__logo">
                            <img src={logo} alt="logo" />
                        </a>
                        <div className="header__search">
                            <input
                                type="text"
                                placeholder='Search for more than 10,000 products'
                                value={filterText}
                                className="input-search"
                                onChange={(e) => setFilterText(e.target.value)}
                            />
                            <img src={loupe} className="header__search-image" alt="loupe" />
                        </div>
                        <div className="header__phone">
                            <p>Phone</p>
                            <p>+98034984089</p>
                        </div>
                        <div className="header__email">
                            <p>Email</p>
                            <p>waggy@gmail.com</p>
                        </div>
                    </div>
                </div>
                <div className="menu">
                    <div className="container header__menu">
                        <Router>
                            <Navbar />
                            <Routes>
                                <Route path="/" />
                            </Routes>
                        </Router>
                        <div className="menu-icon">
                            <img src={account} alt="account" />
                            <img src={heart} alt="heart" />
                            <img src={cart} alt="cart" />
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}
 
export default Header;