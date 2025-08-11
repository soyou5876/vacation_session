import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import se_icon from '../../assets/img/home/se_icon.svg'
import filter from '../../assets/img/beverages/filter.svg'
import x_icon from '../../assets/img/serach/x_icon.png'
import sr01 from '../../assets/img/serach/sr01.png'
import sr02 from '../../assets/img/serach/sr02.png'
import sr03 from '../../assets/img/serach/sr03.png'
import sr04 from '../../assets/img/serach/sr04.png'
import sr05 from '../../assets/img/serach/sr05.png'
import sr06 from '../../assets/img/serach/sr06.png'
import plus_btn from '../../assets/img/home/plus_btn.svg'
import Nav from '../Nav';

const Search = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const keyword = queryParams.get('q') || 'Egg';

  return (
    <div className="search_wrap container">
      <div className="header">
        <div className="search_miniwrap">
          <div className="se_inner">
            <button className="se_icon"><img src={se_icon} alt="" /></button>
            <p className="se_text">{keyword}</p>
          </div>
          <button className='x_icon' onClick={() => navigate(-1)}>
            <img src={x_icon} alt="" />
          </button>
        </div>
        <button onClick={() => navigate('/filterpage')}><img src={filter} alt="" /></button>
      </div>

      <div className="menu">
        <div className="product">
          <div className="img"><img src={sr01} alt="" /></div>
          <div className="detail">
            <h2>Sprite Can</h2>
            <p>325ml, Price</p>
          </div>
          <div className="btn">
            <h1>$1.50</h1>
            <button className='plus_btn'><img src={plus_btn} alt="" /></button>
          </div>
        </div>

        <div className="product">
          <div className="img"><img src={sr02} alt="" /></div>
          <div className="detail">
            <h2>Sprite Can</h2>
            <p>325ml, Price</p>
          </div>
          <div className="btn">
            <h1>$1.50</h1>
            <button className='plus_btn'><img src={plus_btn} alt="" /></button>
          </div>
        </div>

        <div className="product">
          <div className="img3"><img src={sr03} alt="" /></div>
          <div className="detail">
            <h2>Sprite Can</h2>
            <p>325ml, Price</p>
          </div>
          <div className="btn">
            <h1>$1.50</h1>
            <button className='plus_btn'><img src={plus_btn} alt="" /></button>
          </div>
        </div>

        <div className="product">
          <div className="img4"><img src={sr04} alt="" /></div>
          <div className="detail">
            <h2>Sprite Can</h2>
            <p>325ml, Price</p>
          </div>
          <div className="btn">
            <h1>$1.50</h1>
            <button className='plus_btn'><img src={plus_btn} alt="" /></button>
          </div>
        </div>

        <div className="product">
          <div className="img5"><img src={sr05} alt="" /></div>
          <div className="detail">
            <h2>Sprite Can</h2>
            <p>325ml, Price</p>
          </div>
          <div className="btn">
            <h1>$1.50</h1>
            <button className='plus_btn'><img src={plus_btn} alt="" /></button>
          </div>
        </div>

        <div className="product">
          <div className="img6"><img src={sr06} alt="" /></div>
          <div className="detail">
            <h2>Sprite Can</h2>
            <p>325ml, Price</p>
          </div>
          <div className="btn">
            <h1>$1.50</h1>
            <button className='plus_btn'><img src={plus_btn} alt="" /></button>
          </div>
        </div>
      </div>

      <Nav />
    </div>
  );
}

export default Search;
