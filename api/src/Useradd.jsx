import React, { useState } from 'react'
import { useNavigate } from 'react-router'

function Useradd() {

const [name,setname] = useState('')
const [age,setage] = useState('')
const [email,setemail] = useState('')
const navigate=useNavigate()

async function handlebtn(){
  console.log(name,email,age);

  const url="http://localhost:3000/users"

  let response = await fetch(url,{
    method:"post",
   
    body:JSON.stringify({ name,age,email })
  })

  response = await response.json()

  if(response){
    alert('new user added')
  }
  navigate("/")
 
  
}

  return (
    <div className='useradd'>
      <input type="text" onChange={(e)=>setname(e.target.value)} placeholder='enter name'/>
      <br /><br />

      <input type="text" onChange={(e)=>setage(e.target.value)} placeholder='enter age'/>
      <br /><br />

      <input type="text" onChange={(e)=>setemail(e.target.value)} placeholder='enter email'/>
      <br /><br />

      <button onClick={handlebtn}>AddUser</button>
    </div>
  )
}

export default Useradd