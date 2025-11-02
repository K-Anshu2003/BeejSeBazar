import React from 'react'
import logo from '../assets/logo.png'
import footerBackImg from '../assets/footerBackImg.jpg';

const Footer = () => {
    return (
        <div className="md:mx-10">
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
                {/* ------ left section ------ */}
                <div>
                    <img className='mb-5 w-40' src={logo} alt="logo" />
                    <p className='w-full md:w-2/3 text-gray-700 leading-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Id omnis voluptate modi illo suscipit hic ab ullam est? Et earum totam nostrum doloribus explicabo exercitationem quos recusandae aperiam ut quisquam.</p>
                </div>

                {/* ------ center section ------ */}
                <div>
                    <p className='text-xl font-medium mb-5'>COMPANY</p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Contact Us</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>

                {/* ------ right section ------ */}
                <div>
                    <p className='text-xl font-medium mb-5'>Get In Touch</p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li>+1 212-456-7890</li>
                        <li>BeejSeBazarApp2025@gmail.com</li>
                    </ul>
                </div>
            </div>

            {/* -------COPYRIGHT TEXT-------- */}
            <div>
                <hr />
                <p className='py-5 text-sm text-center'>Copyright 2024@ BeejSeBazar - All Rights Reserved</p>
            </div>
        </div>
    )
}

export default Footer
