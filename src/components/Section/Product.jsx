import React from 'react'
import back_btn from '../../assets/img/product/back_btn.svg'
import share from '../../assets/img/product/share.svg'
import apple from '../../assets/img/product/apple.png'
import heart from '../../assets/img/product/heart.svg'
import m from '../../assets/img/product/m.svg'
import p from '../../assets/img/product/p.svg'
import down from '../../assets/img/product/down.svg'
import next from '../../assets/img/product/next.svg'
import star from '../../assets/img/product/star.png'
import { useNavigate } from 'react-router-dom';

const Product = () => {
    const navigate = useNavigate();

    return (
        <div className='product_wrap container'>
            <div className="header">
                <div className="header_line">
                    <button className="back_btn" onClick={() => navigate('/')}><img src={back_btn} alt="" /></button>
                    <button className="share"><img src={share} alt="" />
                    </button>
                </div>
                <img src={apple} alt="" className="apple" />

            </div>
            <div className="name">
                <div className="up">
                    <div className="text">
                        <h1>Natural Red Apple</h1>
                        <p>1kg,Price</p></div>
                    <div className="heart"><img src={heart} alt="" /></div>
                </div>
                <div className="down">
                    <div className="amount">
                        <img src={m} alt="" className="m" />
                        <div className="number">1</div>
                        <img src={p} alt="" className="p" />
                    </div>
                    <h3>$4.99</h3>
                </div>
            </div>
            <div className="detail">
                <div className="line"></div>
                <div className="title">
                    <h2>Product Detail</h2>
                    <button className="down"><img src={down} alt="" /></button>
                </div>
                <p>
                    Apples are nutritious. Apples may be good for weight loss. apples may be good for your heart. As part of a healtful and varied diet.
                </p>

            </div>
            <div className="nut">
               <div className="line"></div>
                <div className="nut_detail">
                    <h2>Nutritions</h2>
                    <div className="gr">100gr</div>
                    <button className="next"><img src={next} alt="" /></button>
                </div>
            </div>
            <div className="review">
                <div className="line"></div>
                <div className="re_detail">
                <h2>Review</h2>
                <img src={star} alt="" className="star" />
                <button className="next"><img src={next} alt="" /></button></div>
            </div>
            <button className="add">Add to Basket</button>
           <div className="bar"></div>
        </div>
    )
}

export default Product
