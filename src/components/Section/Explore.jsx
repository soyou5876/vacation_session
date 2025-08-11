import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ex01 from '../../assets/img/explore/ex01.png'
import ex02 from '../../assets/img/explore/ex02.png'
import ex03 from '../../assets/img/explore/ex03.png'
import ex04 from '../../assets/img/explore/ex04.png'
import ex05 from '../../assets/img/explore/ex05.png'
import ex06 from '../../assets/img/explore/ex06.png'
import Nav from '../Nav'
import se_icon from '../../assets/img/home/se_icon.svg'

const Explore = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = () => {
        navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    };
     const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div className='explore_wrap container'>
            <div className="header">
                <h1>Find Products</h1>
                <div className="esearch_wrap">
                    <div className="se_inner">
                        <button className="se_icon" onClick={handleSearch}>
                            <img src={se_icon} alt="" />
                        </button>
                        <input
                            type="text"
                            placeholder="Search Store"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="menu">
                <div className="sec1">
                    <img src={ex01} alt="" />
                    <h2>Fresh Fruits & Vegetable</h2>
                </div>
                <div className="sec2">
                    <img src={ex02} alt="" />
                    <h2>Cooking Oil & Ghee</h2>
                </div>
                <div className="sec3">
                    <img src={ex03} alt="" />
                    <h2>Meat & Fish</h2>
                </div>
                <div className="sec4">
                    <img src={ex04} alt="" />
                    <h2>Bakery & Snacks</h2>
                </div>
                <div className="sec5">
                    <img src={ex05} alt="" />
                    <h2>Dairy & Eggs</h2>
                </div>
                <div className="sec6" onClick={() => navigate('/beverages')} style={{ cursor: 'pointer' }}>
                    <img src={ex06} alt="" />
                    <h2>Beverages</h2>
                </div>
                <div className="sec7">
                    <img src={ex01} alt="" />
                    <h2>Fresh Fruits & Vegetable</h2>
                </div>
                <div className="sec8">
                    <img src={ex01} alt="" />
                    <h2>Fresh Fruits & Vegetable</h2>
                </div>
            </div>


            <Nav />
        </div >
    )
}

export default Explore
