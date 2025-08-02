import React from 'react'
import profile from '../../assets/img/profile.png'
import right_btn from '../../assets/img/right_btn.png'
import left_btn from '../../assets/img/left_btn.svg'
import contact_img from '../../assets/img/contact_img.svg'
import funding from '../../assets/img/funding.svg'
import bank from '../../assets/img/bank.png'
import doc from '../../assets/img/doc.svg'
import setting from '../../assets/img/setting.svg'
import Nav from '../Section/Nav'


const Profile = () => {
    return (
        <div className="container">
            <div className='profile_wrap'>
                <div className="header">
                    <img src={left_btn} alt="" className="left_btn" />
                    <h3>Profile</h3>
                </div>
                <div className="people">
                    <img src={profile} alt="" />
                    <p className="name">Janas Macroni</p>
                    <p className="job">Expert</p>
                </div>
                <div className="section">
                    <div className="first_sec">
                        <img src={contact_img} alt="" className="sec_img" />
                        <h3 className="info_1">Contact Info</h3>
                        <img src={right_btn} alt="" className="right_btn" />
                    </div>
                    <div className="first_sec">
                        <img src={funding} alt="" className="sec_img" />
                        <h3 className="info_2">Source of Funding Info</h3>
                        <img src={right_btn} alt="" className="right_btn" />
                    </div>
                    <div className="first_sec">
                        <img src={bank} alt="" className="sec_img" />
                        <h3 className="info_3">Bank Account Info</h3>
                        <img src={right_btn} alt="" className="right_btn" />
                    </div>
                    <div className="first_sec">
                        <img src={doc} alt="" className="sec_img" />
                        <h3 className="info_4">Document Info</h3>
                        <img src={right_btn} alt="" className="right_btn" />
                    </div>
                    <div className="first_sec">
                        <img src={setting} alt="" className="sec_img" />
                        <h3 className="info_5">Settings</h3>
                        <img src={right_btn} alt="" className="right_btn" />
                    </div>
                </div>
                <Nav />
            </div>
        </div>
    )
}

export default Profile
