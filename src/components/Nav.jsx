import React from 'react';
import { NavLink } from 'react-router-dom'; 
import { ReactComponent as Nav01 } from '../assets/img/nav/nav01.svg';
import { ReactComponent as Nav02 } from '../assets/img/nav/nav02.svg';
import { ReactComponent as Nav03 } from '../assets/img/nav/nav03.svg';
import { ReactComponent as Nav04 } from '../assets/img/nav/nav04.svg';
import { ReactComponent as Nav05 } from '../assets/img/nav/nav05.svg';
import nav06 from '../assets/img/nav/nav06.svg';

const Nav = () => {
    return (
        <div className='nav_wrap'>
            <div className="nmenu_wrap">

                <NavLink to="/" className={({ isActive }) => `nmenu ${isActive ? 'active' : ''}`}>
                    <div className="shop"><Nav01 /></div>
                    <p>Shop</p>
                </NavLink>

                <NavLink to="/explore" className={({ isActive }) => `nmenu ${isActive ? 'active' : ''}`}>
                    <div className="shop"><Nav02 /></div>
                    <p>Explore</p>
                </NavLink>

                <NavLink to="/cart" className={({ isActive }) => `nmenu ${isActive ? 'active' : ''}`}>
                    <div className="shop"><Nav03 /></div>
                    <p>Cart</p>
                </NavLink>

                <NavLink to="/favorite" className={({ isActive }) => `nmenu ${isActive ? 'active' : ''}`}>
                    <div className="shop"><Nav04 /></div>
                    <p>Favorite</p>
                </NavLink>

                <NavLink to="/account" className={({ isActive }) => `nmenu ${isActive ? 'active' : ''}`}>
                    <div className="shop"><Nav05 /></div>
                    <p>Account</p>
                </NavLink>
            </div>

            <div className="bar"><img src={nav06} alt="" /></div>
        </div>
    )
}

export default Nav;
