import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaHome } from "react-icons/fa";
import { BiTransfer } from "react-icons/bi";
import { FaShare } from "react-icons/fa";
import { FaIdCard } from "react-icons/fa";
import { BsGraphUpArrow } from "react-icons/bs";
import { IoSettingsSharp } from "react-icons/io5";
import { MdLogout } from "react-icons/md";




const Mainpage = () => {


    return (
        <div className="mainpage-container">
            <div className="side-bar">

                <ul className='uperlist'>


                    <li>
                        <FaHome size={22}  />
                        <NavLink to="/Dashboard" className={({ isActive }) => isActive ? "active-link" : ""}>
                            Dashboard </NavLink>
                    </li>
                    <li>
                        <BiTransfer />
                        <NavLink to="/Transactions" className={({ isActive }) => isActive ? "active-link" : ""}>Transactions</NavLink>
                    </li>

                    <li>
                        <FaShare />
                        <NavLink to="/Transfer" className={({ isActive }) => isActive ? "active-link" : ""}>Transfer</NavLink>
                    </li>
                    <li>
                        < FaIdCard />
                        <NavLink to="/AccountAndCards" className={({ isActive }) => isActive ? "active-link" : ""}>AccountAndCards</NavLink>
                    </li>
                    <li>
                        <BsGraphUpArrow />
                        <NavLink to="/Investments" className={({ isActive }) => isActive ? "active-link" : ""}>Investments</NavLink>
                    </li>
                </ul>
                <ul className='sllist'>
                    <li>
                        <IoSettingsSharp />
                        <NavLink to="/Mainbar" className={({ isActive }) => isActive ? "active-link" : ""} >Setting</NavLink>
                    </li>
                    <li>
                        <MdLogout />
                        <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""} >Logout</NavLink>
                    </li>
                </ul>

            </div>



        </div>
    )
}

export default Mainpage