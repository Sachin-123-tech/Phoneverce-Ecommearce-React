import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import AppLayout from "./components/layouts/AppLayout"; // 
import Error from "./pages/Error";
import Shoping from "./pages/Shoping";
import Contact from "./pages/Contact"; //   
import { shopingIteam } from "./api/ProductsApi"; // shopingIteam fetch from ProductsApi.js file
import GetcardDetails from "./components/ui/GetcardDetails"; // get card details from getcardDetails.js file
import { getApiDetails } from "./api/GetApiDetails"; // get api details from getApiDetails.js file
import { contactData } from "./pages/Contact"; // contact data fetch from contact page
 
// import './App.css'



const router= createBrowserRouter ([
  
  {
    path:'/',
    element:<AppLayout/>,
    errorElement:<Error/>,
    children:[
      {
        path:'/',
        element:<Home/>
      },
      {
        path:'/about',
        element:<About/>
      },
      {
        path:'/shoping',
        element:<Shoping/>,
        loader:shopingIteam
        
      },
      {
        path:'/shoping/:id',
        element:<GetcardDetails/>,
        loader:getApiDetails
        
      },
      
      {
        path:'/contact',
        element:<Contact/>,
        action:contactData
      }
    ]
  }

  // {
  //   path:'/',
  //   element:<Home/>
  // },
  // {
  //   path:'/my',
  //   element:<About/>
  // }
])


function App() {
  return (
    <>
   
   <RouterProvider router={router} />
     
    </>
  );
}

export default App;
 
//  old method in router 

/*
import React from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';

const rou=()=>{
 
  const router= createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route  path='/' element={<Home/>} />
        <Route path='/about'  element={<About/>} />
      </Route> 
    )
  )
  return <RouterProvider router={router} />

}

export default rou;


*/