"use client"

import Link from 'next/link';

import { usePathname } from 'next/navigation';
import React from 'react';

const NavBar = () => {
  const pathname = usePathname();
  console.log(pathname)
  if(!pathname.includes("dashboard")){
    return (
        <div className='justify-center w-11/12 mx-auto'>
             <nav className='flex  justify-between'>
          <ul>
         <Link href="/">   Home</Link>
          </ul>
          <ul>
       <Link href="/services">     Services</Link>
          </ul>
          <ul>
        <Link href="/about">    About</Link>
          </ul>
        </nav>
        </div>
    );
  }else{
    return <></>
  }

};

export default NavBar;