import React from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts"
import { NavLink } from 'react-router-dom'
import Prograssbar from './prograssbar'
import { useEffect, useState } from 'react'
import Multiprograssbar from './Multiprograssbar'
import Withdrawal from './Withdrawal'
import Retail from './Retail'
import Leisure from './Leisure'
import { FaBurger } from "react-icons/fa6";
import { BiTransfer } from "react-icons/bi";
import { FaPlane } from "react-icons/fa";
import { FaLessThan } from "react-icons/fa6";
import { FaGreaterThan } from "react-icons/fa6";
import { FaArrowUp } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";
import { IoMdNotifications } from "react-icons/io";
import { FaCaretUp } from "react-icons/fa";
import { FaCaretDown } from "react-icons/fa";
import { FaToriiGate } from "react-icons/fa";
import user from "../assets/avatar-7.jpg"


const Array = [

  {
    name: "1/1",
    students : 10,
    fees: "305"
  },
  {
    name: "1/2",
    students: 8,
    fees: "125"
  },
  {
    name: "1/3",
    students: 6,
    fees: "105"
  },
  {
    name: "1/4",
    students: 7,
    fees: "505"
  },
  {
    name: "1/5",
    students: 5,
    fees: "650 "
  },
  {
    name: "1/6",
    students: 4,
    fees: "650 "
  },
  {
    name: "1/7",
    students: 2,
    fees: "650 "
  },



]

const abc = [
  {
    name: "1/1",
    students: 1,
    fees: "305"
  },
  {
    name: "1/1",
    students: 4,
    fees: "305"
  },
  {
    name: "1/1",
    students: 7,
    fees: "305"
  },
  {
    name: "1/1",
    students: 8,
    fees: "305"
  },
  {
    name: "1/1",
    students: 7,
    fees: "305"
  },
  {
    name: "1/1",
    students: 10,
    fees: "305"
  },
  {
    name: "1/1",
    students: 14,
    fees: "305"
  },
  {
    name: "1/1",
    students: 25,
    fees: "305"
  },

]

const Dashboard = () => {

  const [value, setValue] = useState(0);

  useEffect(() => {
    setInterval(() => {
      setValue((val) => val + 1);
    }, 10);
  }, [])

  return (


    <div className="dash-container">

      <div className="dash-title">


        <div className="mainpage-frow">
          <div className="frow-heading">
            <span style={{ color: '#1e1f26ff' }}>Dashboard</span>
          </div>
          <div className="frow-info">
            <IoMdNotifications size={25} />
            <img src={user} width="40px" height="40px" />
            <p style={{ fontSize: "16", fontWeight: "500 ", lineHeight: "" }}>Nicola Rich</p>
            <FaAngleDown />
          </div>

        </div>

      </div>


      <div className="dashboard-mainpart">


        {/* left side  */}
        <div className="left-dash-container">

          <div className="dash-container-frow">


            <div className="dash-balance">

              <div className="dash-bal-frow">
                <div>
                  <span style={{ fontSize: "16px", fontWeight: "700", lineHeight: "18px" }}>Total Balance</span>

                </div>
                <div className='arrow-with-value'>
                  <FaArrowUp style={{ height: "25px", width: "25px", borderRadius: "100px", backgroundColor: "#20B2AA", color: "white", padding: ".2rem" }} />
                  <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px", color: "#20B2AA" }}>2.36%</span>

                </div>
              </div>

              <div className="dash-bal-srow"> <h3>USD 10,000.00</h3>
              </div>

              <div className="dash-bal-trow">

                <div className="dash-bal-trow-inco">
                  < FaCaretUp color='green' style={{ marginRight: "8px", paddingTop: "2px" }} />
                  <span style={{ fontSize: "14px", lineHeight: "14px" }}>Income</span>
                  <h3>USD 30,000.00</h3>
                </div>

                <div className="dash-bal-trow-expe">
                  <FaCaretDown color='red' style={{ marginRight: "8px", paddingTop: "2px" }} />
                  <span style={{ fontSize: "14px", lineHeight: "14px", alignItems: "center" }}>Expenses</span>
                  <h3>USD 20,000.00</h3>
                </div>
              </div>



            </div>

            <div className="dash-saving">
              <div className="dash-sav-frow">
                <div>
                  <span style={{ fontSize: "16px", fontWeight: "700", lineHeight: "18px" }}>Total Balance</span>
                </div>
                <div className='arrow-with-value'>
                  <FaArrowUp style={{ height: "25px", width: "25px", borderRadius: "100px", backgroundColor: "#20B2AA", color: "white", padding: ".2rem" }} />
                  <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px", color: "#20B2AA" }}>2.36%</span>

                </div>

              </div>

              <div className="dash-sav-srow"> <h3>USD 5,000.00</h3>
              </div>


              <div className="dash-sav-graph">
                <ResponsiveContainer width="85%" aspect={4} >

                  <BarChart data={abc} width={10} height={100}>

                    <Tooltip />
                    <Bar dataKey="students" fill="#b5dcf2" barSize={20} />

                  </BarChart>
                </ResponsiveContainer>

              </div>
            </div>


          </div>

          <div className="bar-graph" style={{marginTop:"2rem"}} >

            <ResponsiveContainer width="" height="" aspect={2.05}  >
              <div className='bar-graph-ftitle-with-opt'>   

              <span style={{color:"white"}}>Statistics</span>
              <div className="categories-opt " style={{ display: "flex", alignItems: "center", gap: "1rem",backgroundColor:"1e1f26" }}>

                <select name="ope" id="ope">
                  <option value="checking account">Last 7 days  </option>
                  <option value="optio1">Option2</option>
                  <option value="optio1">Option3</option>
                  <option value="optio1">Option4</option>
                </select>

               

              </div>
             
             </div>

              <BarChart data={Array} width={0} height={0}>
                <Legend verticalAlign="top" align="center" iconSize={5} iconType='circle' height={0.5} wrapperStyle={{
                  bottom: "15rem",
                  fontSize: '24px',
                  fontWeight:"bold",
                  paddingBottom: '5rem',
                  paddingRight: 'rem',


                }} />
                <XAxis axisLine={false} tick={{fontSize:14,fill:"white"}} tickMargin={15} dataKey="name" tickLine={false} color='white' />

                <YAxis axisLine={false} tick={{fontSize:14,fill:"white"}} tickMargin={20} tickLine={false} />
                <Tooltip />
                <CartesianGrid height={10} color='#55595f' vertical={false} strokeOpacity={2} strokeWidth={1.5} />


                <Bar dataKey="students" fill="#f8f9fa" barSize={12} />
                <Bar dataKey="students" fill="#b5f2f5" barSize={12} />


              </BarChart >
            </ResponsiveContainer>
          </div>

          <div className="card1-trow">

            <div className="card1-left-card">


              <NavLink to="/prograssbar" className={({ isActive }) => isActive ? "active-link" : ""} ></NavLink>

              <div className="card1-trow-fline">


                <div className="card1-trow-name">
                  <h3>Goals</h3>
                  <p>Summer Vaction</p>

                </div>

                <div className='card1-trow-icon'>
                  <FaLessThan />
                  <FaGreaterThan />
                </div>
              </div>

              <div className="dash-progressbar">
                <FaPlane style={{ height: "56px", width: "56px", border: "1px solid balck", borderRadius: "100px", backgroundColor: "white", padding: "1rem" }} />
                <Prograssbar value={value} />
              </div>
            </div>


            <div className="right-card">
              <div className="right-card-frow">
                <h3>Spending Overview</h3>
                <NavLink to="/multiprograssbar" className={({ isActive }) => isActive ? "active-link" : ""} ></NavLink>
                <div className="right-progressbar">
                  <Multiprograssbar value={value} />
                  <Withdrawal value={value} />
                  <Retail value={value} />
                  <Leisure value={value} />
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* right-side */}

        <div className="right-dash-container">

          <div className="right-dahs-frow">
            <h3 style={{ fontSize: "1.8rem" }}>Transaction</h3>
            <p >View all</p>
          </div>

          <div className="right-dahs-srow">

            <a href=""> All</a>
            <a href=""> Expenses</a>
            <a href=""> Income</a>

          </div>
          <div className="right-dahs-trow"></div>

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

          <div className="right-dash-frow">
            <h3>Quick Transfer</h3>

            <div className='right-dash-info'>
              <div>
                <FaPlus size={10} style={{ border: "1px solid white", height: "50px", width: "50px", padding: "12px", borderRadius: "2rem", backgroundColor: "white", color: "black" }} />
                <p> add name</p>
              </div>
              <div>
                <img src={user} alt="" />
                <p> Maria Purple</p>
              </div>
              <div>
                <img src={user} alt="" />
                <p> Leonard Smith</p>
              </div>
              <div>
                <img src={user} alt="" />
                <p> Oscar Wild</p>
              </div>
              <div>
                <img src={user} alt="" />
                <p> Karen Potter</p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>


  )
}

export default Dashboard

