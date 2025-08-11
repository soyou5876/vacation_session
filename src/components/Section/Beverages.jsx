import React from 'react'
import back_btn from '../../assets/img/product/back_btn.svg'
import be01 from '../../assets/img/beverages/be01.png'
import be02 from '../../assets/img/beverages/be02.png'
import be03 from '../../assets/img/beverages/be03.png'
import be04 from '../../assets/img/beverages/be04.png'
import be05 from '../../assets/img/beverages/be05.png'
import be06 from '../../assets/img/beverages/be06.png'
import plus_btn from '../../assets/img/home/plus_btn.svg'
import filter from '../../assets/img/beverages/filter.svg'
import { useNavigate } from 'react-router-dom';

const Beverages = () => {
    const navigate = useNavigate();
    return (
        <div className='beverages_wrap container'>
            <div className="header">
                <button><img src={back_btn} alt=""  onClick={() => navigate('/')} /></button>
                <h1>Beverages</h1>
                <button className="filter"><img src={filter} alt="" /></button>
            </div>
            <div className="menu">
                <div className="product">
                    <div className="img"><img src={be01} alt="" /></div>
                    <div className="detail">
                        <h2>Diet Coke</h2>
                        <p>355mi, Price</p>
                    </div>
                    <div className="btn">
                        <h1>$1.99</h1>
                        <button className='plus_btn'><img src={plus_btn} alt="" /></button></div>
                </div>
                <div className="product">
                    <div className="img"><img src={be02} alt="" /></div>
                    <div className="detail">
                        <h2>Sprite Can</h2>
                        <p>325ml, Price</p>
                    </div>
                    <div className="btn">
                        <h1>$1.50</h1>
                        <button className='plus_btn'><img src={plus_btn} alt="" /></button></div>
                </div>
                <div className="product">
                    <div className="img"><img src={be03} alt="" /></div>
                    <div className="detail">
                        <h2>Apple & Grape Juice</h2>
                        <p>2L, Price</p>
                    </div>
                    <div className="btn">
                        <h1>$15.99</h1>
                        <button className='plus_btn'><img src={plus_btn} alt="" /></button></div>
                </div>
                <div className="product">
                    <div className="img"><img src={be04} alt="" /></div>
                    <div className="detail">
                        <h2>Orenge Juice</h2>
                        <p>2L, Price</p>
                    </div>
                    <div className="btn">
                        <h1>$15.99</h1>
                        <button className='plus_btn'><img src={plus_btn} alt="" /></button></div>
                </div>
                <div className="product">
                    <div className="img"><img src={be05} alt="" /></div>
                    <div className="detail">
                        <h2>Coca Cola Can</h2>
                        <p>325ml, Price</p>
                    </div>
                    <div className="btn">
                        <h1>$4.99</h1>
                        <button className='plus_btn'><img src={plus_btn} alt="" /></button></div>
                </div>
                <div className="product">
                    <div className="img"><img src={be06} alt="" /></div>
                    <div className="detail">
                        <h2>Pepsi Can</h2>
                        <p>330ml, Price</p>
                    </div>
                    <div className="btn">
                        <h1>$4.99</h1>
                        <button className='plus_btn'><img src={plus_btn} alt="" /></button></div>
                </div>
            </div>
            <div className="bar"></div>
        </div>
    )
}

export default Beverages
