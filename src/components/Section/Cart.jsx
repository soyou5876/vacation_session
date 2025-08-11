import React from 'react'
import be01 from '../../assets/img/home/best01.png'
import m from '../../assets/img/product/m.svg'
import p from '../../assets/img/product/p.svg'
import ca_x from '../../assets/img/cart/ca_x.svg'
import sr01 from '../../assets/img/serach/sr01.png'
import banana from '../../assets/img/home/banana.png'
import be02 from '../../assets/img/home/best02.png'
import Nav from '../Nav'

const Cart = () => {
    return (
        <div className='cart_wrap container'>
            <div className="header">
                <h1>My Cart</h1>
            </div>
            <div className="section">
                <div className="line"></div>
                <div className="sec_wrap">
                    <div className="sec1"><img src={be01} alt="" /></div>
                    <div className="sec2">
                        <h2>Bell Pepper Red</h2>
                        <p>1kg, Price</p>
                        <div className="amount">
                            <div className="m"><img src={m} alt=""  /></div>
                            <div className="number">1</div>
                            <div className="p"><img src={p} alt=""  /></div>
                        </div>
                    </div>
                    <div className="sec3"><button className="remove" >
                        <img src={ca_x} alt="" />
                    </button>
                        <div className="price">$4.99</div>
                    </div>
                </div>
            </div>
            <div className="section">
                <div className="line"></div>
                <div className="sec_wrap">
                    <div className="sec1"><img src={sr01} alt="" /></div>
                    <div className="sec2">
                        <h2>Egg Chicken Red</h2>
                        <p>4Pcs, Price</p>
                        <div className="amount">
                            <div className="m"><img src={m} alt=""  /></div>
                            <div className="number">1</div>
                            <div className="p"><img src={p} alt=""  /></div>
                        </div>
                    </div>
                    <div className="sec3"><button className="remove">
                        <img src={ca_x} alt="" />
                    </button>
                        <div className="price">$1.99</div>
                    </div>
                </div>
            </div>
            <div className="section">
                <div className="line"></div>
                <div className="sec_wrap">
                    <div className="sec1"><img src={banana} alt="" /></div>
                    <div className="sec2">
                        <h2>organic Bananas</h2>
                        <p>12kg, Price</p>
                        <div className="amount">
                            <div className="m"><img src={m} alt=""  /></div>
                            <div className="number">1</div>
                            <div className="p"><img src={p} alt=""  /></div>
                        </div>
                    </div>
                    <div className="sec3"><button className="remove" >
                        <img src={ca_x} alt="" />
                    </button>
                        <div className="price">$3.00</div>
                    </div>
                </div>
            </div>
            <div className="section">
                <div className="line"></div>
                <div className="sec_wrap">
                    <div className="sec1"><img src={be02} alt="" /></div>
                    <div className="sec2">
                        <h2>Ginger</h2>
                        <p>250gm, Price</p>
                        <div className="amount">
                            <div className="m"><img src={m} alt=""  /></div>
                            <div className="number">1</div>
                            <div className="p"><img src={p} alt=""  /></div>
                        </div>
                    </div>
                    <div className="sec3"><button className="remove" >
                        <img src={ca_x} alt="" />
                    </button>
                        <div className="price">$2.99</div>
                    </div>
                </div>
            </div>
            <div className="btns">
                <button className="go_btn">
                    <span className="text">Go to Checkout</span>
                    <span className="p_btn">$12.96</span>
                </button>
            </div>
        <Nav />
        </div>
    )
}

export default Cart
