import React from 'react'
import { FaUserEdit } from "react-icons/fa";
import { FaUnlockAlt } from "react-icons/fa";
import { IoMdNotifications } from "react-icons/io";
import { FaMoneyCheckAlt } from "react-icons/fa";
import user from "../assets/avatar-7.jpg"
import { FaAngleDown } from "react-icons/fa";
import { FaPencilAlt } from "react-icons/fa";

const Mainbar = () => {
    return (
        <div className="main-bar">

            {/* frist row */}
            <div className="mainpage-frow">
                <div className="frow-heading">
                    <span style={{ color: '#1e1f26ff' }}>Account Settings</span>
                </div>
                <div className="frow-info">
                <IoMdNotifications  size={25}/>
                    <img src={user} width="40px" height="40px" />
                    <p style={{fontSize:"16",fontWeight:"500 ",lineHeight:""}}>Nicola Rich</p>
                    <FaAngleDown />
                </div>

            </div>
            {/* second row */}
            <div className="mainpage-srow">
                <FaUserEdit />
                <h3>Personal info</h3>
                <FaUnlockAlt />
                <h3>Password and Security</h3>
                <IoMdNotifications />
                <h3>Notifications</h3>
                < FaMoneyCheckAlt />
                <h3>Choose plan</h3>
            </div>

            {/* third row */}
            <div className="mainpage-trow">
            <FaPencilAlt size={35} style={{position:'relative',border:"1px solid black",left:"6rem",backgroundColor:"black",color:"white",borderRadius:"1.4rem",top:"3.5rem",height:"35px",width:"35px",padding:"8px"}}/>
                <img src={user}  height="90px" width="90px"  border="1px solid balck"  />
            </div>

            {/* fourth row */}
            <div className="mainpage-ftrow">

                <div className="mainpage-ftrow-name">

                    <div className='fname'>
                        <label htmlFor="First name"  >First name</label>
                        <input type="text" placeholder='Nicola' />
                    </div>
                    <div className='lname'>
                        <label htmlFor="Last name" >Last name</label>
                        <input type="text" placeholder='Rich' />
                    </div>
                </div>

                <div className="mainpage-ftrow-email">

                    <div>
                        <label htmlFor="Email" >Email</label>
                        <input type="email" placeholder='email@gmail.com' />
                    </div>

                    <div>
                        <label htmlFor="Phone number" >Phone number</label>
                        <input type="number" placeholder='+000 111 222 333' />
                    </div>

                    <div>

                        <label htmlFor="Street Address" >Street Address</label>
                        <input type="text" placeholder='Sesame Street 000' />

                    </div>
                </div>

                <div className="mainpage-ftrow-city">

                    <div className="zipcode">
                        <label htmlFor="Zip code" >Zip code</label>
                        <input type="number" placeholder='1234' />
                    </div>

                    <div className="city">

                        <label htmlFor="City" >City</label>
                        <input type="text" placeholder='NYC' />

                    </div>
                </div>

                <div className="mainpage-ftrow-state">


                    <div className="state">
                        <label htmlFor="State" >State</label>
                        <input type="text" placeholder='New York' />
                    </div>


                    <div className="country">

                        <label htmlFor="Country" >Country</label>
                        <input type="text" placeholder='United States' />
                    </div>
                </div>
            </div>

            {/* fifth-row */}
            <div className="mainpage-fifthrow"  >
                <button type='submit'>Save Changes</button>
            </div>

        </div>
    )
}

export default Mainbar