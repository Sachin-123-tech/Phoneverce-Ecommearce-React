import React from 'react'
import Header from './Header'
import { Outlet,  useNavigation } from 'react-router-dom'
import Footer from './Footer'
import Loading from './Loading'

export default function AppLayout() {
  const loader=useNavigation()
  // console.log(loader)
  if(loader.state==="loading ")
    { return <Loading/>}
  return (
    <>
     <Header/>
     <Outlet/>
     <Footer/> 
    </>
  )
}

