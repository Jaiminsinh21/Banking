import React from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts"
import { CiCreditCard1 } from "react-icons/ci";
import { FaEye } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { IoSettings } from "react-icons/io5";
import { GiNetworkBars } from "react-icons/gi";
import { FaAddressCard } from "react-icons/fa";
import { FaTv } from "react-icons/fa";
import { GiWeightLiftingUp } from "react-icons/gi";
import { FaMusic } from "react-icons/fa";
import { FaBucket } from "react-icons/fa6";
import { FaMoneyCheckAlt } from "react-icons/fa";
import { FaShirt } from "react-icons/fa6";
import { FaTheaterMasks } from "react-icons/fa";
import { FaBurger } from "react-icons/fa6";
import { FaToriiGate } from "react-icons/fa";
import { BiTransfer } from "react-icons/bi";
import { FaArrowLeft } from "react-icons/fa6";
import { IoMdNotifications } from "react-icons/io";
import user from "../assets/avatar-7.jpg"
import { FaAngleDown } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { FaLessThan } from "react-icons/fa6";
import { FaGreaterThan } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";



const CreditCard = () => {

    const navigate = useNavigate();

    function goToaccount() {
        //    navigate("./AccountAndCards");
    }
    const abc = [
        {
            name: "1/1",
            students: 450,
            fees: "3050"
        },
        {
            name: "1/1",
            students: 250,
            fees: "305"
        },
        {
            name: "1/1",
            students: 200,
            fees: "305"
        },
        {
            name: "1/1",
            students: 150,
            fees: "305"
        },

    ]

    return (
        <div className="creditcard-container">


            <div className="account-title">
                <div className="mainpage-frow">
                    <div className="frow-heading">
                        <span style={{ color: '#1e1f26ff' }}>
                            < FaArrowLeft onClick={goToaccount} style={{ top: "25px", marginRight: "1rem" }} />
                            Account Settings</span>
                    </div>
                    <div className="frow-info">
                        <IoMdNotifications size={25} />
                        <img src={user} width="40px" height="40px" />
                        <p style={{ fontSize: "16", fontWeight: "500 ", lineHeight: "" }}>Nicola Rich</p>
                        <FaAngleDown />
                    </div>

                </div>

            </div>



            <span>Credit Card</span>

            <div className="creditcard-container-uperpart">

                <div className="Creditcard-leftpart">

                    <div className="card-part-btn">
                        <div className="leftcredit-part">

                            <div className="leftcredit-part-frow">


                                <div className='credit-all-fround'>
                                    <div className='credit-fround' ></div>
                                    <div className='credit-froun' style={{ position: "relative", right: ".6rem" }}></div>
                                </div>
                                <CiCreditCard1 size={30} color='white' opacity={.5} backgroundColor="white" />
                            </div>
                            <div className="leftcredit-part-srow">
                                <p style={{ fontSize: "12px", lineHeight: "14px" }}>Available Balance</p>
                                <h3 style={{ fontSize: "24px", lineHeight: "28px", fontWeight: "700" }}>USD 10,000.00</h3>
                            </div>
                            <div className="leftcredit-part-trow">

                                <h4>1111 **** **** 0000</h4>

                                <div className="leftcredit-part-trow-name-date">
                                    <h5>Nichol Rich</h5>
                                    <h5>12/24</h5>
                                </div>


                            </div>


                        </div>

                        <div className="rightcredit-part">


                            <div className="rightcredit-part-frow">
                                <span style={{ fontSize: "14px", lineHeight: "16px" }}>Type</span>
                                <div className='rightcredit-part-frow-list'>
                                    <h3 style={{ fontSize: "16px", fontWeight: "700", lineHeight: "18px" }}>Physical</h3>
                                    <div className='active-round'>
                                        <div className="green-round"></div>
                                        <p> Active</p>
                                    </div>
                                </div>
                            </div>
                            <div className="rightcredit-part-srow">
                                <span style={{ fontSize: "14px", lineHeight: "16px", fontWeight: "500" }}>Card Number</span>

                                <p style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }}>1111 0000 1100 0000    <FaEye /></p>

                            </div>
                            <div className="rightcredit-part-trow">
                                <span style={{ fontSize: "14px", lineHeight: "16px" }}>Expiration date</span>
                                <div className='rightcredit-part-trow-list'>
                                    <h4 style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }} >12/24</h4>

                                    <div className="month-round">
                                        <div className="red-round">
                                        </div>
                                        <span style={{ fontSize: "12px", fontWeight: "500", lineHeight: "14px", color: "#d62554ff" }}> 1 month left</span>
                                    </div>
                                </div>


                            </div>
                            <div className="rightcredit-part-ftrow">
                                <h4 style={{ fontSize: "14px", lineHeight: "16px" }}>CVC</h4>
                                <div className='rightcredit-part-ftrow-list'>

                                    < p style={{ fontWeight: "500" }}>***</p>
                                    <div className='lock-permissoins'>
                                        <FaLock />
                                        <span style={{ fontSize: "12px", textAlign: "left", lineHeight: "14px" }}>Permisson required</span>
                                    </div>
                                </div>
                            </div>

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

                <div className="Creditcard-rightpart">
                    <p>Quick action</p>
                    <div className="quick-part">
                        <div className="quick-part-frow">
                            <div className="quick-part-frow-fitem">
                                <div className="quick-part-round">
                                    <FaEye size={20} style={{ marginTop: "1.15rem", marginLeft: "1.1rem" }} />
                                </div>
                                <p>Show pin</p>
                            </div>
                            <div className="quick-part-frow-fitem">
                                <div className="quick-part-round">
                                    <FaLock size={20} style={{ marginTop: "1.15rem", marginLeft: "1.1rem" }} />
                                </div>
                                <p>Show pin</p>
                            </div>
                            <div className="quick-part-frow-fitem">
                                <div className="quick-part-round">
                                    <IoSettings size={20} style={{ marginTop: "1.15rem", marginLeft: "1.1rem" }} />
                                </div>
                                <p>Show pin</p>
                            </div>
                        </div>

                        <div className="quick-part-frow">
                            <div className="quick-part-frow-fitem">
                                <div className="quick-part-round">
                                    < GiNetworkBars size={20} style={{ marginTop: "1.15rem", marginLeft: "1.1rem" }} />
                                </div>
                                <p>Show pin</p>
                            </div>
                            <div className="quick-part-frow-fitem">
                                <div className="quick-part-round">
                                    <FaBucket size={20} style={{ marginTop: "1.15rem", marginLeft: "1.1rem" }} />
                                </div>
                                <p>Show pin</p>
                            </div>
                            <div className="quick-part-frow-fitem">
                                <div className="quick-part-round">
                                    <FaAddressCard size={20} style={{ marginTop: "1.15rem", marginLeft: "1.1rem" }} />
                                </div>
                                <p>Show pin</p>
                            </div>
                        </div>
                    </div>
                    <div className="subscriptions-part">
                        <div className="subscriptions-title-part">
                            <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }}>My Subscriptions-part</span>
                            <span style={{ fontSize: "12px", lineHeight: "14px" }}>Manage</span>
                        </div>
                        <div className='vertical-line'></div>

                        <div className="subscriptions-part-frow">
                            <div className='icon-width-subscriptions'>

                                <FaTv style={{ width: "30px", height: "30px", borderRadius: "100px", backgroundColor: "white", padding: ".36rem", color: "black" }} />
                                <span style={{ fontSize: "14px", lineHeight: "16px" }}>Netflix   </span>

                            </div>
                            <span style={{ fontSize: "14px", fontWeight: "500", lineHeight: "16px", marginLeft: "1.6rem" }}>$39/month</span>
                        </div>
                        <div className="subscriptions-part-frow">

                            <div className="icon-width-subscriptions">

                                <GiWeightLiftingUp style={{ width: "30px", height: "30px", borderRadius: "100px", backgroundColor: "white", padding: ".36rem", color: "black" }} />
                                <span style={{ fontSize: "14px", lineHeight: "16px", whiteSpace: "nowrap" }}>Super Gym </span>

                            </div>
                            <span style={{ fontSize: "14px", fontWeight: "500", lineHeight: "16px" }}>$39/month</span>
                        </div>
                        <div className="subscriptions-part-frow">
                            <div className="icon-width-subscriptions">
                                <FaMusic style={{ height: "30px", width: "30px", borderRadius: "100px", backgroundColor: "white", padding: ".36rem", color: "black" }} />
                                <span style={{ fontSize: "14px", lineHeight: "16px", whiteSpace: "nowrap" }}>Pear Music </span>

                            </div>
                            <span style={{ fontSize: "14px", fontWeight: "500", lineHeight: "16px" }}>$39/month</span>
                        </div>



                    </div>


                </div>
            </div>
            <div className="creditcard-container-downpart">
                <div className="creditcard-down-titlepart">
                    <span>Card Transaction</span>
                    <div className="transactions-searchbaar">
                        <input type="text" placeholder='Search' id='searchbar' />
                        <button style={{ position: "relative", height:"47px" ,right: "50px", top: "1.8px" }}>
                            <FaSearch size={17} style={{ paddingRight: "3px", color: "white" }} />
                        </button>
                    </div>

                </div>
                <p>Pending</p>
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
                <p>today</p>
                <div className="right-dahs-trow-left">

                    <FaToriiGate style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#C6B5F2", padding: ".9rem" }} />


                    <div className="right-dash-text">
                        <div>
                            <h4 style={{ fontWeight: "bold", color: "#1e1f26ff" }}>The Market</h4>
                            <p>Groceries</p>
                        </div>
                        <span style={{ paddingLeft: "4.1rem" }}>-$92.50</span>
                    </div>

                </div>
                <div className="right-dahs-trow-left">

                    <FaToriiGate style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#b5dcf2", padding: ".9rem" }} />


                    <div className="right-dash-text">
                        <div>
                            <h4 style={{ fontWeight: "bold", color: "#1e1f26ff" }}>Quick Transfer</h4>
                            <p>Maria Purple</p>
                        </div>
                        <span style={{ paddingLeft: "1.5rem", color: " rgb(72, 228, 176)" }}>+$350.36</span>
                    </div>

                </div>
                <div className="right-dahs-trow-left">

                    <BiTransfer style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#FEC0A7", padding: ".9rem" }} />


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

                    < FaBurger style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#C6B5F2", padding: ".9rem" }} />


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
    )
}

export default CreditCard