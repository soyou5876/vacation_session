import React from 'react'
import be02 from '../../assets/img/beverages/be02.png'
import be01 from '../../assets/img/beverages/be01.png'
import be03 from '../../assets/img/beverages/be03.png'
import be05 from '../../assets/img/beverages/be05.png'
import be06 from '../../assets/img/beverages/be06.png'
import next_btn from '../../assets/img/product/next.svg'
import Nav from '../Nav'

const Favorite = () => {
    return (
        <div className='favorite_wrap container'>
            <div className="header">
                <h1>Favorite</h1>
            </div>
            <div className="section">
                <div className="line"></div>
                <div className="sec_wrap">
                    <div className="sec1"><img src={be02} alt="" /></div>
                    <div className="sec2">
                        <h2>Sprite Can</h2>
                        <p>325ml, Price</p>
                    </div>
                    <div className="sec3">
                        <div className="price">$1.50</div>
                        <button className="next_btn" >
                            <img src={next_btn} alt="" />
                        </button>
                    </div>
                </div>
            </div>
            <div className="section">
                <div className="line"></div>
                <div className="sec_wrap">
                    <div className="sec1"><img src={be01} alt="" /></div>
                    <div className="sec2">
                        <h2>Deit Coke</h2>
                        <p>355ml, Price</p>
                    </div>
                    <div className="sec3">
                        <div className="price">$1.99</div>
                        <button className="next_btn" >
                            <img src={next_btn} alt="" />
                        </button>
                    </div>
                </div>
            </div>
            <div className="section">
                <div className="line"></div>
                <div className="sec_wrap">
                    <div className="sec1"><img src={be03} alt="" /></div>
                    <div className="sec2">
                        <h2>Apple & Grape Juice</h2>
                        <p>2L, Price</p>
                    </div>
                    <div className="sec3">
                        <div className="price">$15.50</div>
                        <button className="next_btn" >
                            <img src={next_btn} alt="" />
                        </button>
                    </div>
                </div>
            </div>
            <div className="section">
                <div className="line"></div>
                <div className="sec_wrap">
                    <div className="sec1"><img src={be05} alt="" /></div>
                    <div className="sec2">
                        <h2>Coca Cola Can</h2>
                        <p>325ml, Price</p>
                    </div>
                    <div className="sec3">
                        <div className="price">$4.99</div>
                        <button className="next_btn" >
                            <img src={next_btn} alt="" />
                        </button>
                    </div>
                </div>
            </div>
            <div className="section">
                <div className="line"></div>
                <div className="sec_wrap">
                    <div className="sec1"><img src={be06} alt="" /></div>
                    <div className="sec2">
                        <h2>Pepsi Can</h2>
                        <p>330ml, Price</p>
                    </div>
                    <div className="sec3">
                        <div className="price">$4.99</div>
                        <button className="next_btn" >
                            <img src={next_btn} alt="" />
                        </button>
                    </div>
                </div>
                <div className="line"></div>
            </div>
            <div className="btns">
                <button className="go_btn">
                    <span className="text">Add All To Cart</span>
                </button>
            </div>
            <Nav />
        </div>
    )
}

export default Favorite
