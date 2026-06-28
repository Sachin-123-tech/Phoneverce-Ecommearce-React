import React from 'react'
import { useLoaderData } from 'react-router-dom'
import Card from '../components/ui/Card'
import "./Shoping.css"

export default function Shoping() {

    const shopingIteam=useLoaderData()
    // console.log(shopingIteam)
  return (
    <>
    

      <div className="all_card">
        {
          shopingIteam.products.map((iteam,index)=>{
            return <Card iteam={iteam} key={index} />
          })
        }
      </div>
   
    </>
  )
}
