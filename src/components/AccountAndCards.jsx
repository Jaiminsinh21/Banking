import React from 'react'
import { useNavigate } from 'react-router-dom';
import { FaArrowUp } from "react-icons/fa";
import { CiCreditCard1 } from "react-icons/ci";
import { IoMdNotifications } from "react-icons/io";
import user from "../assets/avatar-7.jpg"
import { FaAngleDown } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { FaLock } from "react-icons/fa";

const AccountAndCards = () => {
  const navigate = useNavigate();

  function credit() {
    navigate("./Creditcard");
  }

  return (

    <div className="account-container">

      <div className="myaccount-container-up">


        <div className="account-title">
          <div className="mainpage-frow">
            <div className="frow-heading">
              <span style={{ color: '#1e1f26ff' }}>Account and Cards</span>
            </div>
            <div className="frow-info">
              <IoMdNotifications size={25} />
              <img src={user} width="40px" height="40px" />
              <p style={{ fontSize: "16", fontWeight: "500 ", lineHeight: "" }}>Nicola Rich</p>
              <FaAngleDown />
            </div>

          </div>
        </div>

        <div className="account-container-title">
          <span>My Account </span>
        </div>
        <div className="account-container-frow">


          <div className="left-tran-card">

            <div className='left-tran-card-frow'>
              <h4 style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }}>Checking Account</h4>
              <FaArrowUp style={{ height: "25px", width: "25px", borderRadius: "100px", backgroundColor: "#20B2AA", color: "white", padding: ".15rem", marginLeft: "7.4rem" }} />
              <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px", color: "#20b2aaff" }}>2,36%</span>
            </div>
            <p style={{ fontSize: "12px", lineHeight: "14px" }} >Balance</p>
            <h3 style={{ fontSize: "32px", fontWeight: "700", lineHeight: "38px", color: "#b5f2e5" }}>USD 10,000.00</h3>

            <div className='tran-line'>

            </div>
            <p style={{ fontSize: "12px", lineHeight: "14px" }}>IBAN</p>
            <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }}>AB11 0000 0000 1111 1111</span>
            <p style={{ fontSize: "12px", lineHeight: "14px" }}>Account owner</p>
            <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }}>Nichola Rich</span>
            <div >
              <button id='sharee-btn'>
                See datails</button>
            </div>

          </div>
          <div className="left-tran-card">

            <div className='left-tran-card-frow'>
              <h4 style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }}>Checking Account</h4>
              <FaArrowUp style={{ height: "25px", width: "25px", borderRadius: "100px", backgroundColor: "#20B2AA", color: "white", padding: ".15rem", marginLeft: "7.4rem" }} />

              <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px", color: "#20b2aaff" }}>2,36%</span>
            </div>
            <p style={{ fontSize: "12px", lineHeight: "14px" }} >Balance</p>
            <h3 style={{ fontSize: "32px", fontWeight: "700", lineHeight: "38px", color: "#b5f2e5" }}>USD 10,000.00</h3>

            <div className='tran-line'>

            </div>
            <p style={{ fontSize: "12px", lineHeight: "14px" }}>IBAN</p>
            <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }}>AB11 0000 0000 1111 1111</span>
            <p style={{ fontSize: "12px", lineHeight: "14px" }}>Account owner</p>
            <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }}>Nichola Rich</span>
            <div >
              <button id='sharee-btn'>
                See datails</button>
            </div>

          </div>
          <div className="left-tran-card">

            <div className='left-tran-card-frow'>
              <h4 style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }}>Checking Account</h4>
              <FaArrowUp style={{ height: "25px", width: "25px", borderRadius: "100px", backgroundColor: "#20B2AA", color: "white", padding: ".15rem", marginLeft: "7.4rem" }} />

              <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px", color: "#20b2aaff" }}>2,36%</span>
            </div>
            <p style={{ fontSize: "12px", lineHeight: "14px" }} >Balance</p>
            <h3 style={{ fontSize: "32px", fontWeight: "700", lineHeight: "38px", color: "#b5f2e5" }}>USD 10,000.00</h3>

            <div className='tran-line'>

            </div>
            <p style={{ fontSize: "12px", lineHeight: "14px" }}>IBAN</p>
            <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }}>AB11 0000 0000 1111 1111</span>
            <p style={{ fontSize: "12px", lineHeight: "14px" }}>Account owner</p>
            <span style={{ fontSize: "16px", fontWeight: "500", lineHeight: "18px" }}>Nichola Rich</span>
            <div >
              <button id='sharee-btn'>
                See datails</button>
            </div>

          </div>




        </div>


      </div>



      <h3 id='mycards'>My Cards</h3>

      <div className="account-container-card">


        <div className="Creditcard">


          <div className="card-part-btn">
            <div className="leftcredit-part">

              <div className="leftcredit-part-frow">


                <div className='credit-all-fround'>
                  <div className='credit-fround' ></div>
                  <div className='credit-froun' style={{ position: "relative", right: ".6rem", }}></div>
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

            <div className="rightcredit-part-line">

              <h2 style={{ fontSize: "20px", fontWeight: "700", lineHeight: "0px", marginTop: "8px" }}>Credit Card</h2>
              <div style={{ marginBottom: "0px", borderBottom: "2.5px solid #55595f" }} className='acco-line'></div>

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
          <div className='credit-btn'>
            <button id='see-btn' onClick={credit}>See details</button>
          </div>
        </div>

        <div className="Debitcard">


          <div className="card-part-btn">
            <div className="leftdebit-part">

              <div className="leftcredit-part-frow">


                <div className='credit-all-fround'>
                  <div className='credit-fround' style={{ backgroundColor: "#81abfe" }}></div>
                  <div className='credit-froun' style={{ position: "relative", right: ".6rem" }}></div>
                </div>
                <CiCreditCard1 size={30} color='white' opacity={.5} backgroundColor="white" />
              </div>
              <div className="leftcredit-part-srow">
                <p style={{ fontSize: "12px", lineHeight: "14px" }}>Available Balance</p>
                <h3 style={{ fontSize: "28px", lineHeight: "28px", fontWeight: "700" }}>USD 8,500.00</h3>
              </div>
              <div className="leftcredit-part-trow">

                <h4>1111 **** **** 0000</h4>

                <div className="leftcredit-part-trow-name-date">
                  <h5>Nichol Rich</h5>
                  <h5>12/24</h5>
                </div>


              </div>


            </div>



            <div className="rightcredit-part-line">

              <h2 style={{ fontSize: "20px", fontWeight: "700", lineHeight: "0px", marginTop: "8px" }}>Debit Card</h2>
              <div style={{ marginBottom: "0px", borderBottom: "2.5px solid #55595f" }} className='acco-line'></div>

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
          <div className='credit-btn'>
            <button id='see-btn'>See details</button>
          </div>
        </div>

      </div>
    </div>


  )
}

export default AccountAndCards
