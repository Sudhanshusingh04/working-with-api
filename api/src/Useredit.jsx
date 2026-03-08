import React from 'react'
import {  useNavigate, useParams } from 'react-router'
import { useState,useEffect } from 'react';


function Useredit() {
const [name,setname]=useState('')
const [age,setage]=useState('')
const [email,setemail]=useState('')
const navigate=useNavigate()



    const {id}=useParams()
   
    async function updatebtn(){
      let url="http://localhost:3000/users/"+id;
       let response= await fetch(url,{
        method:"put",
        body:JSON.stringify({name,age ,email})
       })
       response= await response.json()
      //  if(response){
      //   alert("updated")
      //  }
       navigate("/")
       
    }
   
    
   const getuserdata=async()=>{

 console.log(id);
 let url="http://localhost:3000/users/"+id;
 let response= await fetch(url)
//  console.log(url);
 
   
 response= await response.json()
 setname(response.name)
 setage(response.age)
 setemail(response.email)


   }

    useEffect(()=>{
     getuserdata()

   },[])

  return (
    <div style={{textAlign:"center"}}>
        <h1>editpage</h1>

     <div>  <input  type="text" value={name} onChange={(e)=>setname(e.target.value)}  placeholder='enter name' /></div> 
     <br />
      <div>  <input  type="number" value={age} onChange={(e)=>setage(e.target.value)} placeholder='enter age' /></div>
     <br />

       <div> <input type="text" value={email} onChange={(e)=>setemail(e.target.value)} placeholder='enter email' /></div>
     <br /><br />
      <button onClick={updatebtn}>updateuser</button>

    </div>
  )
}

export default Useredit