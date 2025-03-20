import React from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip,CartesianGrid  } from "recharts"
import { CiCoinInsert } from "react-icons/ci";
import { FaCoins } from "react-icons/fa";
import { IoMdRefresh } from "react-icons/io";
import { FaAppleAlt } from "react-icons/fa";
import { IoIosLeaf } from "react-icons/io";
import { FaCarAlt } from "react-icons/fa";
import { IoMdNotifications } from "react-icons/io";
import { FaAngleDown } from "react-icons/fa";
import user from "../assets/avatar-7.jpg"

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


const Investments = () => {
  return (
    <div className="investments-container">

      <div className="account-title">
     <div className="mainpage-frow">
                             <div className="frow-heading">
                               <span style={{ color: '#1e1f26ff' }}>Investments</span>
                             </div>
                             <div className="frow-info">
                               <IoMdNotifications size={25} />
                               <img src={user} width="40px" height="40px" />
                               <p style={{ fontSize: "16", fontWeight: "500 ", lineHeight: "" }}>Nicola Rich</p>
                               <FaAngleDown />
                             </div>
                   
                           </div>
      </div>

      <div className="investments-container-frow">
        <div className="investments-container-frow-firstbox">
          <CiCoinInsert style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#b5dcf2", padding: ".9rem" }} />
          <div className='fristbox-items'>
            <p style={{ fontSize: "12px", lineHeight: "14px" }}>Total invested</p>
            <h4 style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700" }}>$10,000.00</h4>
          </div>

        </div>
        <div className="investments-container-frow-secondbox">

          <FaCoins style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#C6B5F2", padding: ".9rem" }} />
          <div className='fristbox-items'>
            <p style={{ fontSize: "12px", lineHeight: "14px" }}>No. of investments</p>
            <h4 style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700" }}>1.600</h4>
          </div>
        </div>
        <div className="investments-container-frow-thirdbox">

          <IoMdRefresh style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#fec0a7", padding: ".9rem" }} />
          <div className='fristbox-items'>
            <p style={{ fontSize: "12px", lineHeight: "14px" }}>Rate of return</p>
            <h4 style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700" }}>+4.75%</h4>
          </div>
        </div>

      </div>

      <div className="investments-container-second">
        <div className="investments-container-leftbar">
          <span>Yearly total investment</span>

          <div className="leftside-bar-graph" style={{}} >

            <ResponsiveContainer width="95%" aspect={2}   >

              <BarChart data={Array} >
                <XAxis axisLine={false} tickLine={false} tickMargin={15} dataKey="name" />
                <YAxis axisLine={false} tickLine={false} tickMargin={15} fill='#f8f9fa' />
            <CartesianGrid stroke="#f9f8fa" vertical={false} horizOriginX={false} strokeOpacity={2} strokeWidth={2.5}/>
                
                
                <Tooltip />

                <Bar dataKey="students" fill="#b5f2f5" barSize={35} />
              </BarChart >
            </ResponsiveContainer>
          </div>
        </div>

        <div className="investments-container-rightbar">
          <span >Yearly total investment</span>

          <div className="rightside-bar-graph" style={{}} >

            <ResponsiveContainer width="95%" aspect={2}   >

              <BarChart data={Array} width={0} height={0} backgroundColor={"#b5dcf2"}>
                <XAxis axisLine={false}  tickLine={false} tickMargin={15} dataKey="name" />
                <YAxis axisLine={false}  tickLine={false} tickMargin={20} fill='#f8f9fa' />
                <CartesianGrid    stroke="#f9f8fa"  vertical={false} horizOriginX={false} strokeOpacity={2} strokeWidth={2.5}/>
               
                <Tooltip />

                <Bar dataKey="students" fill="#c6b5f2" barSize={35} />
              </BarChart >
            </ResponsiveContainer>
          </div>
        </div>

      </div>


      {/* <span>My investments</span> */}

      <div className="investments-container-third">

        <div className="investments-container-left-part">


          <span>My investment </span>

          <div className="myinvesment-left-part">

            <div style={{ height: "90px" }} className="myinvesment-part-frow">


              <div className="myinvestments-frow-firstbox">
                <FaAppleAlt style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#b5dcf2", padding: ".9rem" }} />
                <div className='fristbox-items'>
                  <h4 style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700" }}>Apple Market</h4>
                  <p style={{ fontSize: "12px", lineHeight: "14px" }}>Ecommerce,Marketpalce</p>
                </div>
              </div>
              <div className='secondbox-items'>
                <h4 style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700" }}>$200.00</h4>
                <p style={{ fontSize: "12px", lineHeight: "14px" }}>Investments value</p>
              </div>
              <div className='thirdbox-items'>
                <h4 style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700", color: "red" }}>-23%</h4>
                <p style={{ fontSize: "12px", lineHeight: "14px" }}>Return value</p>
              </div>


            </div>

            <div style={{ backgroundColor: "#f8f9fa", width: "600px", height: "90px" }} className="myinvesment-part-srow">


              <div className="myinvestments-frow-firstbox">
                <IoIosLeaf style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#fec0a7", padding: ".9rem" }} />
                <div className='fristbox-items'>
                  <h4 style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700" }}>Greenery</h4>
                  <p style={{ fontSize: "12px", lineHeight: "14px" }}>Ecommerce,Marketpalce</p>
                </div>
              </div>
              <div className='secondbox-items'>
                <h4 style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700" }}>$200.00</h4>
                <p style={{ fontSize: "12px", lineHeight: "14px" }}>Investments value</p>
              </div>
              <div className='thirdbox-items'>
                <h4 style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700" }}>0%</h4>
                <p style={{ fontSize: "12px", lineHeight: "14px" }}>Return value</p>
              </div>


            </div>

            <div style={{ height: "90px" }} className="myinvesment-part-trow">


              <div className="myinvestments-frow-firstbox">
                <FaCarAlt style={{ height: "50px", width: "50px", borderRadius: "100px", backgroundColor: "#C6B5F2", padding: ".9rem" }} />
                <div className='fristbox-items'>
                  <h4 style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700" }}>T Motors</h4>
                  <p style={{ fontSize: "12px", lineHeight: "14px" }}>Ecommerce,Marketpalce</p>
                </div>
              </div>
              <div className='secondbox-items'>
                <h4 style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700" }}>$200.00</h4>
                <p style={{ fontSize: "12px", lineHeight: "14px" }}>Investments value</p>
              </div>
              <div className='thirdbox-items'>
                <h4 style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700", color: "#20b2aa" }}>+16%</h4>
                <p style={{ fontSize: "12px", lineHeight: "14px" }}>Return value</p>
              </div>
            </div>

          </div>
        </div>

        <div className="investments-container-right-part">


          <span>Trending stock</span>

          <div style={{ color: "#f9fafe" }} className="myinvesment-part-trow-rightpart">
            <div className="trow-rightpart-frow">
              <p style={{ fontSize: "16px", lineHeight: "18px" }}>Name</p>
              <p style={{ fontSize: "16px", lineHeight: "18px" }}>Price</p>
              <p style={{ fontSize: "16px", lineHeight: "18px" }}>Return</p>
            </div>

            <div style={{ paddingTop: ".0rem" }} className='tran-line'>
            </div>

            <div className="trow-rightpart-frow">
              <p style={{ fontSize: "16px", lineHeight: "18px" }}>Coinspace</p>
              <p style={{ fontSize: "16px", lineHeight: "18px", marginRight: "2.5rem" }}>$100</p>
              <p style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700", color: "#20b2aa" }}>+10%</p>
            </div>

            <div className="trow-rightpart-frow">
              <p style={{ fontSize: "16px", lineHeight: "18px" }}>DocSign</p>
              <p style={{ fontSize: "16px", lineHeight: "18px", marginRight: "2.5rem" }}>$100</p>
              <p style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700", color: "red" }}>-8%</p>

            </div>
            <div className="trow-rightpart-frow">
              <p style={{ fontSize: "16px", lineHeight: "18px" }}>Traget & Co.</p>
              <p style={{ fontSize: "16px", lineHeight: "18px", marginRight: "3.5rem" }}>$100</p>
              <p style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700", color: "#20b2aa" }}>+10%</p>

            </div>
            <div className="trow-rightpart-frow">
              <p style={{ fontSize: "16px", lineHeight: "18px" }}>HNL Bank</p>
              <p style={{ fontSize: "16px", lineHeight: "18px", marginRight: "2.2rem" }}>$100</p>
              <p style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700", color: "#20b2aa" }}>+10%</p>

            </div>
            <div className="trow-rightpart-frow">
              <p style={{ fontSize: "16px", lineHeight: "18px" }}>Average Motors</p>
              <p style={{ fontSize: "16px", lineHeight: "18px", marginRight: "6rem" }}>$100</p>
              <p style={{ fontSize: "16px", lineHeight: "18px", fontWeight: "700" }}>0%</p>

            </div>
          </div>
        </div>

      </div>

    </div>


  )
}

export default Investments