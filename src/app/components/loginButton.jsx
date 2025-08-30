"use client";
import React from 'react';
import { signIn } from "next-auth/react"


const LoginButton = () => {
    return (
        <div className='font-bold flex justify-center p-4 border-2 w-1/12'>
          <button onClick={() => signIn()}>Sign in</button>
        </div>
    );
};

export default LoginButton;