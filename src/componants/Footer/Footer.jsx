import React from 'react';

const Footer = () => {
    return (
        <div className='bg-black'>
            <div className='md:flex md:justify-evenly text-center space-y-9 text-white p-15'>

                    <div className='md:w-1/5'>
                        <h1 className='text-xl font-bold mb-3'>CS-Ticket System</h1>
                        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem, iure magnam. Beatae nam fugiat minus labore commodi</p>
                    </div>


                    <div>
                        <h1 className='text-xl font-bold mb-3'>Company</h1>
                        <ul>
                            <li>About Us</li>
                            <li>Our Mission</li>
                            <li>Contact Saled</li>
                        </ul>
                    </div>



                    <div>
                        <h1 className='text-xl font-bold mb-3'>Services</h1>
                        <ul>
                            <li>Products & Services</li>
                            <li>Customer Stories</li>
                            <li>Download Apps</li>
                        </ul>
                    </div>


                      <div>
                        <h1 className='text-xl font-bold mb-3'>Information</h1>
                        <ul>
                            <li>Privacy Policy</li>
                            <li>Terms & Conditions</li>
                            <li>Join Us</li>
                        </ul>
                    </div>


                    <div>
                        <h1 className='text-xl font-bold mb-3'>Social Links</h1>
                        <ul>
                            <li>@CS-Ticket-System</li>
                            <li>@CS-Ticket-System</li>
                            <li>@CS-Ticket-System</li>
                            <li>support@cst.com</li>
                        </ul>
                    </div>
            </div>








            <div className='py-4'>
                <h3 className='text-white text-center'>© 2025 CS — Ticket System. All rights reserved.</h3>
            </div>
        </div>
    );
};

export default Footer;