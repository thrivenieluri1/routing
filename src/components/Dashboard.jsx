import React from 'react'
import { Outlet } from 'react-router-dom'
function Dashboard() {
  return (
    <>
    <h1>Hi Dashboard Page!. Welcome to the site</h1>
    <Outlet/>
    </>
  )
}

export default Dashboard