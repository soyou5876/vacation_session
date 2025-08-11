import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Filterpage = () => {
    const navigate = useNavigate();

    const [categories, setCategories] = useState({
        Eggs: true,
        "Noodles & Pasta": false,
        "Chips & Crisps": false,
        "Fast Food": false
    });

    const [brands, setBrands] = useState({
        "Individual Callection": false,
        "Cocola": true,
        "Ifad": false,
        "Kazi Farmas": false
    });

    const toggleCategory = (item) => {
        setCategories({ ...categories, [item]: !categories[item] });
    };

    const toggleBrand = (item) => {
        setBrands({ ...brands, [item]: !brands[item] });
    };

    return (
        <div className='Filterpage_wrap container'>
            <div className="header">
                <button className="x"  onClick={() => navigate(-1)}>✕</button>
                <h1>Filters</h1>
            </div>

            <div className="section">
                <div className="innerc">
                    <h2>Categories</h2>
                    {Object.keys(categories).map((item) => (
                        <label key={item} className="checkbox_wrap">
                            <input
                                type="checkbox"
                                checked={categories[item]}
                                onChange={() => toggleCategory(item)}
                            />
                            <span className="checkmark"></span>
                            <span className="label_text">{item}</span>
                        </label>
                    ))}</div>
                <div className="innerb">
                    <h2>Brand</h2>
                    {Object.keys(brands).map((item) => (
                        <label key={item} className="checkbox_wrap">
                            <input
                                type="checkbox"
                                checked={brands[item]}
                                onChange={() => toggleBrand(item)}
                            />
                            <span className="checkmark"></span>
                            <span className="label_text">{item}</span>
                        </label>
                    ))}
                </div>
                <button className="apply_btn">Apply Filter</button>
                <div className="bar"></div> </div>

        </div>


    );
};

export default Filterpage;
