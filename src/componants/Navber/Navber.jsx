import React from 'react';

const Navber = () => {
    return (
        <div className='flex w-11/12 justify-between py-4 mx-5'>
            <h1 className='font-bold text-3xl '>CS-Ticket System</h1>
            <ul className='md:flex  gap-5 items-center  hidden'>
                <li className='cursor-pointer text-sm  '>Home</li>
                <li className='cursor-pointer text-sm '>FAQ</li>
                <li className='cursor-pointer text-sm '>Changelog</li>
                <li className='cursor-pointer text-sm '>Blog</li>
                <li className='cursor-pointer text-sm '>Download</li>
                <li className='cursor-pointer text-sm '>Contact</li>
                 <li><button className='bg-[#422AD5] py-3 px-5  text-white font-bold rounded-xl'>+ New Ticket</button></li>
            </ul>
        </div>
    );
};

export default Navber;