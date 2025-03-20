import React from 'react'
import { IoMdNotifications } from "react-icons/io";
import { FaAngleDown } from "react-icons/fa";
import user from "../assets/avatar-7.jpg"
import { FaPlus } from "react-icons/fa";


const Transfer = () => {
  return (


    <div className="tran-container">

      <div className="tran-title">

        <div className="mainpage-frow">
          <div className="frow-heading">
            <span style={{ color: '#1e1f26ff' }}>Transfer</span>
          </div>
          <div className="frow-info">
            <IoMdNotifications size={25} />
            <img src={user} width="40px" height="40px" />
            <p style={{ fontSize: "16", fontWeight: "500 ", lineHeight: "" }}>Nicola Rich</p>
            <FaAngleDown />
          </div>

        </div>

      </div>

      <div  className='main-part-tran'>
        <div className="left-tran-container">



          <div className="left-container-title">
            <span>Select Payer </span>
          </div>

          <div className="left-checking">
            <label htmlFor="opt" ></label>

            <select name="opt" id="opt">
              <option value="checking account">Checking Account  </option>
              <option value="option1">Option2</option>
              <option value="option1">Option3</option>
              <option value="option1">Option4</option>
            </select>
          </div>

          <div className="left-tran-card">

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
          <div>
            <button id='share-btn'>
              <img src="" alt="logo" />
              Share IBAN</button>
          </div>
          <div>

            <button id='req-btn'> < img src="" alt="logo" /> Request payment</button>
          </div>

          <div className="right-dash-frow" style={{ backgroundColor: "#ebf3f9", color: "#1e1f26", width: "360px" }}>
            <h3>Saved Benefiviaries</h3>

            <div className='right-dash-info' >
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

            </div>
          </div>

        </div>

        <div className="right-tran-container">
          <div className="right-container-title">
            <span>Transfer to </span>
          </div>
          <div className="right-tran-container-frow">

            <p>Own account</p>
            <p>Other account</p>
          </div>

          <div className="right-tran-container-srow">
            <p>Beneficiary</p>
          </div>
          <div className="right-tran-container-from">
            <form action="">

              <div className='right-tran-benefi'>


                <input type="text" placeholder='IBAN*' />

                <input type="number" placeholder='Amount                                                                                                                                                                                                                USD 0.00' />
                <input type="date" placeholder='Datedgsdvsd' />
              </div>

              <div className="right-tran-container-trow">
                <p>Other data</p>


                <div className='right-tran-container-input'>
                  <div className='right-tran-container-input-row1'>
                    <input type="text" placeholder='Transfer purpose' />
                    <input id='margin' type="text" placeholder="Beneficiary's  name" />
                  </div>
                  <div className='right-tran-container-input-row1'>
                    <input type="text" placeholder="Beneficiary's  email" />
                    <input id='margin' type="text" placeholder="Payer's reference" />
                  </div>
                </div>
                <input type="text" placeholder="informarion for beneficiary" />
              </div>
              <button id='continue-btn'> Continue</button>



            </form>
          </div>

        </div>
      </div>

    </div>

  )
}

export default Transfer