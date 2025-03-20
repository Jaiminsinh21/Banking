import Login from './components/login'
import './App.css'
import Mainpage from './components/Mainpage'
import Verifypage from './components/Verifypage'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Dashboard from './components/Dashboard'
import Transfer from './components/Transfer'
import AccountAndCards from './components/AccountAndCards'
import Investments from './components/Investments'
import Mainbar from './components/Mainbar'
import Prograssbar from './components/prograssbar'
import Transactions from './components/Transactions'
import CreditCard from './components/CreditCard'


const router = createBrowserRouter(
  [
    {
      path: "/",
      element:
        <div>
          <Login />
        </div>
    },
    {
      path: "/Verifypage",
      element:
        <div>
          <Verifypage />
        </div>
    },
    {
      path: "/Mainpage",
      element:
        <div>
          <Mainpage/>
        </div>
    },
    {
      path: "Verifypage/Mainbar",
      element:
      <div className="main">
        <Mainpage/>
        <div>
          <Mainbar />
        </div>
      </div>

    },
    {
      path: "/Dashboard",
      element:
        <div className='main'>
          <Mainpage />
          <div>
            <Dashboard />
        
          </div>
        </div>
    },
    {
      path: "/Transfer",
      element:
        <div className='main'>
          <Mainpage />
          <div>
            <Transfer />
          </div>
        </div>
    },
    {
      path: "/Mainbar",
      element:
        <div className='main'>
          <Mainpage />
          <div>
            <Mainbar />
          </div>
        </div>
    },
    {
      path: "/Investments",
      element:
        <div className='main'>
          <Mainpage />
          <div>
            <Investments />
          </div>
        </div>
    },
    {
      path: "/AccountAndCards",
      element:

        <div className='main'>
          <Mainpage />
          <div>
            <AccountAndCards />

          </div>
        </div>
    },
    {
      path: "/Transactions",
      element:

        <div className='main'>
          <Mainpage />
          <div>
       <Transactions/>

          </div>
        </div>
    },
    {
      path: "/AccountAndCards/Creditcard",
      element:
      <div className='main'>
          <Mainpage />
        <div>
          <CreditCard/>
        </div>
        </div>
    },
    {
      path: "/AccountAndCards/Creditcard/AccountAndCards/Creditcard",
      element:
      <div className='main'>
          <Mainpage />
        <div>
          <CreditCard/>
        </div>
        </div>
    },




  ]
)
function App() {


  return (
    <div>
      <div>
        <RouterProvider router={router} />
        {/* <Mainpage/> */}
     

      </div>
    </div>
  )
}

export default App
