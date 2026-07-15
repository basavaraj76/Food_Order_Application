import { useEffect, useState } from "react";
import style from "./Navbar.module.css";
import { Link } from "react-router-dom";

export const Navbar = ({search,setSearch}) => {

    
    return (
        <nav className={style.navbar}>

            <div className={style.searchBox}>

                <input
                    className={style.search}
                    type="text"
                    placeholder="Search food..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button className={style.searchBtn}>
                    Search
                </button>

            </div>

            <div className={style.navLinks}>

                <Link to="/">
                    <button>Home</button>
                </Link>

                <Link to="/cart">
                    <button>Cart</button>
                </Link>

                <Link to="/login">
                    <button>Login</button>
                </Link>

                <Link to="/wishlist">
                    <button>Wishlist</button>
                </Link>

                <Link to="/profile">
                    <button>Profile</button>
                </Link>

            </div>

        </nav>
    );
};