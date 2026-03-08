import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router'


function Userlist() {
  const [api, setapi] = useState([])
  const Navigate=useNavigate()

  useEffect(() => {
    
    
    apihandler()
  }, [])
  const url = "http://localhost:3000/users"

  const apihandler = async () => {
    let response = await fetch(url)
    response = await response.json()
    setapi(response)
    console.log(response);
  }
  

  const handledelete= async(id)=>{
   let response = await fetch(url+"/"+id,{
    method:"delete",
  })
  // console.log(id);

  response = await response.json()
  if(response){
    alert('response deleted')
    apihandler()
  }
  }
  const handleedit=(id)=>{
        // console.log(id);
        Navigate("/edit/"+id)
        
    }

  

  return (
    <>
      <ul className='apilist headerlist'>
        <li>Name</li>
        <li>Age</li>
        <li>Email</li>
        <li>action</li>
        <li>edit</li>
        

      </ul>

      {api.map((item) => (
        <ul key={item.id} className='apilist'>
          <li>{item.name}</li>
          <li>{item.age}</li>
          <li>{item.email}</li>
          <li><button onClick={()=>handledelete(item.id)}>delete</button></li>
          <li><button onClick={()=>handleedit(item.id)}>edit</button></li>
        </ul>
      ))}
    </>
  )
}

export default Userlist