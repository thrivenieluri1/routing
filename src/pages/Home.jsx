import {React,useState }from 'react'
import { useNavigate } from 'react-router-dom'
function Home() {
  const navigate =useNavigate();
  const [name,setName]=useState("");
  function GoToUSer(){
    navigate(`dashboard/user/${name}`);
  }
  return (
    <>
    <h1>Hi Home Page!.Check whether all the content is loading or not</h1>
    <input type='text' placeholder='Enter your name' onChange={(e)=>setName(e.target.value)} value={name}/>
    <button type='submit' onClick={(GoToUSer)}> Proceed</button>
    </>
  )
}

export default Home