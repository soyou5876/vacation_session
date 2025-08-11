import React from 'react'
import carrot from '../assets/img/home/carrot.svg'
import lo_icon from '../assets/img/home/lo_icon.svg'
import se_icon from '../assets/img/home/se_icon.svg'
import apple from '../assets/img/home/apple.png'
import banner from '../assets/img/home/banner.png'
import banana from '../assets/img/home/banana.png'
import plus_btn from '../assets/img/home/plus_btn.svg'
import best01 from '../assets/img/home/best01.png'
import best02 from '../assets/img/home/best02.png'
import gro01 from '../assets/img/home/gro01.png'
import gro02 from '../assets/img/home/gro02.png'
import gro03 from '../assets/img/home/gro03.png'
import gro04 from '../assets/img/home/gro04.png'
import Nav from '../components/Nav'
import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <div className='home_wrap container'>
            <div className="header">
                <div className="icon"><img src={carrot} alt="" /></div>
                <div className="location">
                    <div className="lo_icon" ><img src={lo_icon} alt="" /></div>
                    <div className="lo_text">Dhaka, Banassre</div>
                </div>
            </div>

            <div className="hsearch_wrap">
                <div className="se_inner">
                    <button className="se_icon"><img src={se_icon} alt="" /> </button>
                    <p className="se_text">Search Store</p></div>
            </div>
            <div className="ppl"><img src={banner} alt="" /></div>
            <div className="exclusive_wrap">
                <div className="ex_header">
                    <h1>Exclusive Offer</h1>
                    <p>See all</p>
                </div>
                <div className="p_wrap">
                    <div className="product">
                        <div className="img"><img src={banana} alt="" /></div>
                        <div className="detail">
                            <h2>Organic Bananas</h2>
                            <p>7pcs, Priceg</p>
                        </div>
                        <div className="btn">
                            <h1>$4.99</h1>
                            <button className='plus_btn'><img src={plus_btn} alt="" /></button></div>
                    </div>
                    <div className="product">
                        <div className="img">
                            <Link to="/product">
                                <img src={apple} alt="Red Apples" />
                            </Link>
                        </div>
                        <div className="detail">
                            <h2>Red Apples</h2>
                            <p>1kg, Priceg</p>
                        </div>
                        <div className="btn">
                            <h1>$4.99</h1>
                            <button className='plus_btn'><img src={plus_btn} alt="" /></button>
                        </div>
                    </div>
                    <div className="product"></div>
                </div>
            </div>

            <div className="exclusive_wrap">
                <div className="ex_header">
                    <h1>Best Selling</h1>
                    <p>See all</p>
                </div>
                <div className="p_wrap">
                    <div className="product">
                        <div className="img"><img src={best01} alt="" /></div>
                        <div className="detail">
                            <h2>Bell Pepper Red</h2>
                            <p>1kg, Priceg</p>
                        </div>
                        <div className="btn">
                            <h1>$4.99</h1>
                            <button className='plus_btn'><img src={plus_btn} alt="" /></button></div>
                    </div>
                    <div className="product">
                        <div className="img"><img src={best02} alt="" /></div>
                        <div className="detail">
                            <h2>Ginger</h2>
                            <p>250gm, Priceg</p>
                        </div>
                        <div className="btn">
                            <h1>$4.99</h1>
                            <button className='plus_btn'><img src={plus_btn} alt="" /></button></div>
                    </div>
                    <div className="product"></div>
                </div>
            </div>
            <div className="exclusive_wrap">
                <div className="ex_header">
                    <h1>Groceries</h1>
                    <p>See all</p>
                </div>
                <div className="gro_wrap">
                    <div className="gro1">
                        <img src={gro01} alt="" />
                        <h2>Pulses</h2>
                    </div>
                    <div className="gro2">
                        <img src={gro02} alt="" />
                        <h2>Rice</h2>
                    </div>
                </div>
                <div className="p_wrap">
                    <div className="product">
                        <div className="img"><img src={gro03} alt="" /></div>
                        <div className="detail">
                            <h2>Beef Bone</h2>
                            <p>1kg, Priceg</p>
                        </div>
                        <div className="btn">
                            <h1>$4.99</h1>
                            <button className='plus_btn'><img src={plus_btn} alt="" /></button></div>
                    </div>
                    <div className="product">
                        <div className="img"><img src={gro04} alt="" /></div>
                        <div className="detail">
                            <h2>Boiler Chicken</h2>
                            <p>1kg, Priceg</p>
                        </div>
                        <div className="btn">
                            <h1>$4.99</h1>
                            <button className='plus_btn'><img src={plus_btn} alt="" /></button></div>
                    </div>
                </div>
            </div>

            <Nav />
        </div>
    )
}

export default Home
