import React from 'react'
import SideBar from '../common/SideBar'
import { Outlet } from 'react-router'

function AppLayout() {
  return (
    <div className='grid grid-cols-12'>
        <div className='col-span-2 '>
            <SideBar />
        </div>
        <div className='col-span-10'>
            <Outlet />
        </div>
    </div>
  );
}

export default AppLayout