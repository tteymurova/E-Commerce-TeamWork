import React from 'react'
import { VscSend } from "react-icons/vsc";
import { FaRegCopyright } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { SlSocialTwitter } from "react-icons/sl";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";


function Footer() {
  return (
    <>
      <div className='bg-black w-full h-100 mt-7.5 text-white '>

        <div className='box flex w-[79%] m-auto pt-17.5 gap-21.75'>
          <div className=' exs flex flex-col gap-4'>
            <h1 className='text-[24px] font-bold'>Exclusive</h1>
            <h1 className='text-[20px] font-medium'>Subscribe</h1>
            <p className='text-[16px] font-light'>Get 10% off your first order</p>
            <div className='flex w-54.25 h-10 border border-white justify-around items-center rounded-sm'>
              <input type="email" placeholder='Enter your email' className='w-[60%] border-none focus:outline-none ' />
              <VscSend className='text-[20px] cursor-pointer' />
            </div>

          </div>
          <div className='sup flex flex-col gap-4 '>
            <h1 className='text-[20px] font-medium'>Support</h1>
            <p className='text-[16px] font-light'>111 Bijoy sarani, Dhaka, <br />
              DH 1515, Bangladesh.</p>
            <p className='text-[16px] font-light'>exclusive@gmail.com</p>
            <p className='text-[16px] font-light'>+88015-88888-9999</p>
          </div>
          <div className='acn sup flex flex-col gap-4'>
            <h1 className='text-[20px] font-medium'>Account</h1>
            <p className='text-[16px] font-light'>My Account</p>
            <p className='text-[16px] font-light'>Login / Register</p>
            <p className='text-[16px] font-light'>Cart</p>
            <p className='text-[16px] font-light' >Wishlist</p>
            <p className='text-[16px] font-light'>Shop</p>
          </div>
          <div className='quick flex flex-col gap-4 '>
            <p className='text-[20px] font-medium'>Quick Link</p>
            <p className='text-[16px] font-light'>Privacy Policy</p>
            <p className='text-[16px] font-light'>Terms Of Use</p>
            <p className='text-[16px] font-light'>FAQ</p>
            <p className='text-[16px] font-light' >Contact</p>
          </div>
          <div className='download quick flex flex-col gap-4 '>
            <p className='text-[20px] font-medium'>Download App</p>
            <div className='flex flex-col gap-2.5'>
              <p className='text-[#696868]'>Save $3 with App New User Only</p>
              <div className='images '>
                <div className='flex gap-5'>
                  <img src="/public/Footer/Qrcode 1.png" alt="qr image" />
                  <div className='apps flex flex-col gap-2.5'>
                    <img src="/public/Footer/playstore.png" alt="playstore" />
                    <img src="/public/Footer/AppStore.png" alt="" />
                  </div>
                </div>
              </div>
            </div>
            <div className='social flex gap-6.5'>
              <FaFacebookF />
              <SlSocialTwitter />
              <FaInstagram />
              <FaLinkedinIn />



            </div>



          </div>

        </div>



      </div>
      <div className='w-full h-15 justify-center items-center text-[#878787] bg-black border-t flex gap-1.25  '>
        <FaRegCopyright className='opacity-50' />
        <p className='opacity-50'> Copyright Rimel 2022. All right reserved</p>

      </div>
    </>
  )
}

export default Footer
