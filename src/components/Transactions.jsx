import React from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts"
import { FaBurger } from "react-icons/fa6";
import { BiTransfer } from "react-icons/bi";
import { CiCreditCard1 } from "react-icons/ci";
import { IoMdNotifications } from "react-icons/io";
import user from "../assets/avatar-7.jpg"
import { FaAngleDown } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { FaToriiGate } from "react-icons/fa";
import { FaLessThan } from "react-icons/fa6";
import { FaGreaterThan } from "react-icons/fa6";
import { FaBucket } from "react-icons/fa6";
import { FaMoneyCheckAlt } from "react-icons/fa";
import { FaShirt } from "react-icons/fa6";
import { FaTheaterMasks } from "react-icons/fa";
const Array = [

    {
        name: "2017",
        students: 1000,
        fees: "1k"
    },
    {
        name: "2018",
        students: 1500,
        fees: "2k"
    },
    {
        name: "2019",
        students: 5000,
        fees: "4k"
    },
    {
        name: "2020",
        students: 1000,
        fees: "505"
    },
    {
        name: "2021",
        students: 900,
        fees: "650 "
    },
    {
        name: "2022",
        students: 2000,
        fees: "650 "
    },




]
const abc = [
    {
        name: "1/1",
        students: 450,
        fees: "305"
    },
    {
        name: "1/1",
        students: 350,
        fees: "305"
    },
    {
        name: "1/1",
        students: 280,
        fees: "305"
    },
    {
        name: "1/1",
        students: 150,
        fees: "305"
    },

]


const Transactions = () => {
    return (

        <div className='transactions-container'>
            <div className="account-title">
                <div className="mainpage-frow">
                    <div className="frow-heading">
                        <span style={{ color: '#1e1f26ff' }}>Transactions</span>
                    </div>
                    <div className="frow-info">
                        <IoMdNotifications size={25} />
                        <img src={user} width="40px" height="40px" />
                        <p style={{ fontSize: "16", fontWeight: "500 ", lineHeight: "" }}>Nicola Rich</p>
                        <FaAngleDown />
                    </div>

                </div>
            </div>

            <div className="transactions-main-container">


                <div className="transactions-container-leftside">


                    <div className='transactions-container-leftside-srow'>
                        <div className='transactions-container-leftside-frow'>
                            <div className="left-checking">
                                <label htmlFor="opt" ></label>

                                <select name="opt" id="opt">
                                    <option value="checking account">Checking Account  </option>
                                    <option value="option1">Option2</option>
                                    <option value="option1">Option3</option>
                                    <option value="option1">Option4</option>
                                </select>
                            </div>

                            <div className="left-transactions-card">

                                <h4 style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }}>Checking Account</h4>
                                <p style={{ fontSize: "12px", lineHeight: "14px" }} >Balance</p>
                                <h3 style={{ fontSize: "32px", fontWeight: "700", lineHeight: "38px", color: "#b5f2e5" }}>USD 10,000.00</h3>

                                <div className='tran-line'>

                                </div>
                                <p style={{ fontSize: "12px", lineHeight: "14px" }}>IBAN</p>
                                <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }}>AB11 0000 0000 1111 1111</span>
                                <p style={{ fontSize: "12px", lineHeight: "14px" }}>Account owner</p>
                                <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }}>Nichola Rich</span>
                            </div>
                        </div>

                        <div className="rightcredit-tran-part">

                            <div className="leftcredit-part-frow">


                                <div className='credit-all-fround'>
                                    <div className='credit-fround' ></div>
                                    <div className='credit-froun' style={{ position: "relative", right: ".6rem", }}></div>
                                </div>
                                <CiCreditCard1 size={30} color='white' opacity={.5} backgroundColor="white" />
                            </div>
                            <div className="leftcredit-part-srow">
                                <p style={{ fontSize: "12px", lineHeight: "14px" }}>Available Balance</p>
                                <h3 style={{ fontSize: "25px", lineHeight: "28px", fontWeight: "700" }}>USD 10,000.00</h3>
                            </div>
                            <div className="leftcredit-part-trow">

                                <h4>1111 **** **** 0000</h4>

                                <div className="leftcredit-part-trow-name-date">
                                    <h5>Nichol Rich</h5>
                                    <h5>12/24</h5>
                                </div>


                            </div>


                        </div>
                    </div>

                    <div className="investments-container-leftbar">
                        <div className="leftside-bar-graph" style={{}} >

                            <ResponsiveContainer width="95%" aspect={2}   >

                                <BarChart data={Array} >
                                    <XAxis dataKey="name" />
                                    <YAxis fill='#f8f9fa' />
                                    <Tooltip />

                                    <Bar dataKey="students" fill="#b5f2f5" barSize={35} />
                                </BarChart >
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="transactions-container-leftside-trow">

                        <div className="leftside-lefftbar">
                            <title>Top categories</title>

                            <div className="trn-cat-graph">
                                <ResponsiveContainer width="34%" aspect={.8} >

                                    <BarChart data={abc} width={10} height={10}>

                                        <Tooltip />
                                        <Bar dataKey="students" fill="#1e1f26" textAnchor="middle" barSize={30} />

                                    </BarChart>
                                </ResponsiveContainer>
                                <div className='horizontal-line'></div>

                                <div className='leftside-rightpart-title'>

                                    <div className="categories-opt " style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>



                                        <select name="op" id="op">
                                            <option value="checking account">Last 30 days  </option>
                                            <option value="optio1">Option2</option>
                                            <option value="optio1">Option3</option>
                                            <option value="optio1">Option4</option>
                                        </select>

                                        < FaLessThan size={10} />
                                        <  FaGreaterThan size={10} />

                                    </div>

                                    <div className="leftside-rightpart-frow">

                                        <div className='hash-icon-title'>

                                            <span style={{ fontSize: "14px", fontFamily: "500", lineHeight: "16px" }}>#</span>
                                            < FaBucket style={{ height: "24px", width: "24px", borderRadius: "100px", backgroundColor: "black", color: "white", padding: ".3rem" }} />
                                            <span style={{ fontSize: "14px", lineHeight: "16px" }}>Groceries</span>

                                        </div>
                                        <span style={{ fontSize: "14px", fontFamily: "500", lineHeight: "16px" }}>$400</span>

                                    </div>
                                    <div className="leftside-rightpart-srow">

                                        <div className="hash-icon-title">
                                            <span style={{ fontSize: "14px", fontFamily: "500", lineHeight: "16px" }}>#</span>
                                            <FaMoneyCheckAlt style={{ height: "24px", width: "24px", borderRadius: "100px", backgroundColor: "black", color: "white", padding: ".3rem" }} />
                                            <span style={{ fontSize: "14px", lineHeight: "16px" }}>Withdrawal</span>
                                        </div>
                                        <span style={{ fontSize: "14px", fontFamily: "500", lineHeight: "16px" }}>$350</span>
                                    </div>
                                    <div className="leftside-rightpart-trow">

                                        <div className="hash-icon-title">
                                            <span style={{ fontSize: "14px", fontFamily: "500", lineHeight: "16px" }}>#</span>
                                            <FaShirt style={{ height: "24px", width: "24px", borderRadius: "100px", backgroundColor: "black", color: "white", padding: ".3rem" }} />
                                            <span style={{ fontSize: "14px", lineHeight: "16px" }}>Retail</span>
                                        </div>
                                        <span style={{ fontSize: "14px", fontFamily: "500", lineHeight: "16px" }}>$280</span>
                                    </div>
                                    <div className="leftside-rightpart-frrow">

                                        <div className="hash-icon-title">
                                            <span style={{ fontSize: "14px", fontFamily: "500", lineHeight: "16px" }}>#</span>
                                            < FaTheaterMasks style={{ height: "24px", width: "24px", borderRadius: "100px", backgroundColor: "black", color: "white", padding: ".3rem" }} />
                                            <span style={{ fontSize: "14px", lineHeight: "16px" }}>Leisure</span>
                                        </div>
                                        <span style={{ fontSize: "14px", fontFamily: "500", lineHeight: "16px" }}>$150</span>

                                    </div>

                                </div>
                            </div>

                        </div>


                    </div>


                </div>

                <div className="transactions-container-rightside">
                    <div className="transactions-container-rightside-frow">
                        <span>Transactions</span>
                        <div className="transactions-searchbaar">
                            <input type="text" placeholder='Search' id='searchbar' />
                            <button style={{ position: "relative", right: "50px", top: "1.3px" }}>
                                <FaSearch size={17} style={{ paddingRight: "3px", color: "white" }} />
                            </button>
                        </div>
                    </div>

                    <div className="right-dahs-srow">

                        <a href=""> All</a>
                        <a href=""> Expenses</a>
                        <a href=""> Income</a>

                    </div>

                    <p>Pending</p>
                    <div className="right-dahs-trow-left">

                        < FaBurger style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#C6B5F2", padding: ".9rem" }} />


                        <div className="right-dash-text">
                            <div>
                                <h4 style={{ fontWeight: "bold", color: "#1e1f26ff" }}>Central Burger</h4>
                                <p>Cafe and Restaurant</p>
                            </div>
                            <span>-$189.36</span>
                        </div>

                    </div>
                    <p>today</p>
                    <div className="right-dahs-trow-left">

                        <FaToriiGate style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#b5dcf2", padding: ".9rem" }} />


                        <div className="right-dash-text">
                            <div>
                                <h4 style={{ fontWeight: "bold", color: "#1e1f26ff" }}>The Market</h4>
                                <p>Groceries</p>
                            </div>
                            <span style={{ paddingLeft: "4.1rem" }}>-$92.50</span>
                        </div>

                    </div>
                    <div className="right-dahs-trow-left">

                        <BiTransfer style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#FEC0A7", padding: ".9rem" }} />


                        <div className="right-dash-text">
                            <div>
                                <h4 style={{ fontWeight: "bold", color: "#1e1f26ff" }}>Quick Transfer</h4>
                                <p>Maria Purple</p>
                            </div>
                            <span style={{ paddingLeft: "1.5rem", color: " rgb(72, 228, 176)" }}>+$350.36</span>
                        </div>

                    </div>
                    <div className="right-dahs-trow-left">

                        <FaToriiGate style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#C6B5F2", padding: ".9rem" }} />


                        <div className="right-dash-text">
                            <div>
                                <h4 style={{ fontWeight: "bold", color: "#1e1f26ff" }}>The Market</h4>
                                <p>Groceries</p>
                            </div>
                            <span style={{ paddingLeft: "4.1rem" }}>-$36.20</span>
                        </div>

                    </div>
                    <p> 21 January 2022</p>
                    <div className="right-dahs-trow-left">

                        < FaBurger style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#B5DCF2", padding: ".9rem" }} />



                        <div className="right-dash-text">
                            <div>
                                <h4 style={{ fontWeight: "bold", color: "#1e1f26ff" }}>Central Burger</h4>
                                <p>Cafe and Restaurant</p>
                            </div>
                            <span>-$189.36</span>
                        </div>

                    </div>
                    <div className="right-dahs-trow-left">

                        <BiTransfer style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#FEC0A7", padding: ".9rem" }} />


                        <div className="right-dash-text">
                            <div>
                                <h4 style={{ fontWeight: "bold", color: "#1e1f26ff" }}>Central Burger</h4>
                                <p>Cafe and Restaurant</p>
                            </div>
                            <span>-$189.36</span>
                        </div>

                    </div>
                    <div className="right-dahs-trow-left">

                        <FaToriiGate style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#b5dcf2", padding: ".9rem" }} />


                        <div className="right-dash-text">
                            <div>
                                <h4 style={{ fontWeight: "bold", color: "#1e1f26ff" }}>Central Burger</h4>
                                <p>Cafe and Restaurant</p>
                            </div>
                            <span>-$189.36</span>
                        </div>

                    </div>


                    <div className="right-dahs-trow-left">

                        < FaBurger style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#B5DCF2", padding: ".9rem" }} />



                        <div className="right-dash-text">
                            <div>
                                <h4 style={{ fontWeight: "bold", color: "#1e1f26ff" }}>Central Burger</h4>
                                <p>Cafe and Restaurant</p>
                            </div>
                            <span>-$189.36</span>
                        </div>

                    </div>


                </div>
            </div>



        </div>
    )
}

export default Transactions