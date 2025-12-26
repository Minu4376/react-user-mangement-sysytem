import React from 'react'
import { Outlet ,useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BackButton from '../components/BackButton'

const RootLayout = () => {
    const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
<>
<Navbar/>
<main>
        {!isHomePage && <BackButton />}

    <Outlet/>
</main>
{/* <Footer/> */}
</>)
}


export default RootLayout