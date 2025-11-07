import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';

const AuthLayouts = () => {
    return (
        <div className='bg-base-200 min-h-screen'>
            <header>
                <Navbar></Navbar>
            </header>
            <main className='w-11/12 mx-auto flex justify-center min-h-screen items-center'>
                <Outlet></Outlet>
            </main>
        </div>
    );
};

export default AuthLayouts;