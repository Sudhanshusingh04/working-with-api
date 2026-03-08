import React from 'react'
import Userlist from './userlist'
import { Route, Routes,NavLink } from 'react-router'
import Useradd from './Useradd'
import Useredit from './Useredit'


function App() {
  return (
    <div>
      <ul className='userlistadd'>
        <li>  <NavLink className="removeunderline" to='/'>userlist</NavLink></li>
        <li> <NavLink className="removeunderline" to='/add'>useradd</NavLink></li>
        <li> <NavLink className="removeunderline" to="/edit">useredit</NavLink></li>
      </ul>
    
     
     
      <h1 style={{textAlign:"center"}}>api </h1>
  <Routes>
  <Route path='/' element={<Userlist/>}/>
  <Route path='/add' element={<Useradd/>}/>
  <Route path="/edit/:id" element={<Useredit/>}/>
  

  


  
  </Routes>
    </div>
  )
}

export default App