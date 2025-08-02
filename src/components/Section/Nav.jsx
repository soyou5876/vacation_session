import React from 'react'
import Home from '../../assets/img/Home.svg'
import Search from '../../assets/img/Search.svg'
import transaction from '../../assets/img/transaction.svg'
import account from '../../assets/img/account.svg'


const Nav = () => {
  return (
    <div className='nav_wrap'>
      <div className="nav_bar">
      <div className="home">
        <img src={Home} alt="" className="home_img" />
        <p>home</p>
      </div>
         <div className="product">
        <img src={Search} alt="" className="prod_img" />
        <p className='prod'>Product</p>
      </div>
         <div className="transaction">
        <img src={transaction} alt="" className="tran_img" />
        <p className='tran'>Transaction</p>
      </div>
         <div className="account">
        <img src={account} alt="" className="acc_img" />
        <p className='acc'>Account</p>
      </div>
      </div>
    </div>
  )
}

export default Nav
