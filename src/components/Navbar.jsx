import { NavLink, BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {

    const activeLink = "menu-link__item menu-link__item--active";
    const defaultLink = "menu-link__item";
    const [activeNav, setActiveNav] = useState(defaultLink);

    return (
        <nav>
            <ul className="menu-link">
                <NavLink to="/" onClick={() => setActiveNav("home")} className={ activeNav === "home" ? activeLink : defaultLink } >Home</NavLink>
                <NavLink to="/" onClick={() => setActiveNav("page")} className={ activeNav === "page" ? activeLink : defaultLink } >Page</NavLink>
                <NavLink to="/" onClick={() => setActiveNav("shop")} className={ activeNav === "shop" ? activeLink : defaultLink } >Shop</NavLink>
                <NavLink to="/" onClick={() => setActiveNav("blog")} className={ activeNav === "blog" ? activeLink : defaultLink } >Blog</NavLink>
                <NavLink to="/" onClick={() => setActiveNav("contact")} className={ activeNav === "contact" ? activeLink : defaultLink } >Contact</NavLink>
                <NavLink to="/" onClick={() => setActiveNav("offers")} className={ activeNav === "offers" ? activeLink : defaultLink } >Offers</NavLink>
            </ul>
        </nav>
    );
}
 
export default Navbar;