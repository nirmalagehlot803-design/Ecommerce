import React from 'react'
import BennerForAll from '../Components/BennerForAll'
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import Data from '../Components/Data';

const Contact = () => {
  return (
    <>
      <BennerForAll/>
      <div className='grid grid-cols-1 xl:grid-cols-2'>
        <div className='flex items-center gap-8 min-w-0 mx-4 mt-8 bg-lime-600/20 rounded-2xl xl:w-[450px] xl:mr-0 xl:mt-23 xl:ml-23'>
          <div className="w-full rounded-[22px] bg-[#07110f] p-6 sm:p-[52px] relative overflow-hidden">
            <div className='absolute -right-0 -top-2 h-[80px] w-[80px] rounded-full bg-lime-500 blur-3xl' />
            <div className='absolute -bottom-2 -left-10 h-[80px] w-[80px] rounded-full bg-purple-500 blur-3xl' />
            <span className="inline-block rounded-full bg-lime-400 px-4 py-2 text-[11px] font-medium text-black xl:mr-54 mb-3">
              Contact Us
            </span>
            <h2 className="mt-7 text-2xl sm:text-[29px] font-bold leading-[1.2] text-white xl:!mr-12">
              Need More Information?
            </h2>
            <h2 className="text-2xl sm:text-[29px] font-bold leading-[1.2] text-white xl:!mr-42">
              Get In Touch
            </h2>
            <p className="mt-5 max-w-[390px] text-[13px] leading-[1.7] text-gray-400 line-clamp-2">
              Have a question, need help with your order, or simply want to know
              more about ShopEase? We’d love to hear from you. Reach out to us
              anytime, and our team will be happy to assist you with your shopping
              experience.
            </p>
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              <div className="flex items-start gap-4">
                <FaPhoneAlt size={20} className="mt-1 shrink-0 text-lime-400"/>
                <div>
                  <p className="text-[14px] font-semibold text-white">Phone Number</p>
                  <p className="mt-2 text-[12px] text-gray-400">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MdEmail size={21} className="mt-1 shrink-0 text-lime-400"/>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-white">Email Address</p>
                  <p className="mt-2 text-[12px] text-gray-400 break-all">support@shopease.com</p>
                </div>
              </div>
              <div className="sm:col-span-2 flex items-start gap-4">
                <FaLocationDot size={21} className="mt-1 shrink-0 text-lime-400"/>
                <div>
                  <p className="text-[14px] font-semibold text-white">Office Location</p>
                  <p className="mt-2 text-[12px] leading-[1.6] text-gray-400">Ajmer, Rajasthan, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="min-w-0 mx-4 mt-8 rounded-[22px] bg-white p-5 sm:p-6 shadow-2xl xl:mx-0 xl:mt-22 xl:w-[500px]">
          <span className="inline-block rounded-full bg-lime-400 px-4 py-2 text-[11px] font-medium text-black">
            Get In Touch
          </span>
          <h2 className="mt-4 text-2xl sm:text-[29px] font-bold leading-[1.2] text-black">
            Send Message
          </h2>
          <p className="mt-4 max-w-[450px] text-[13px] leading-[1.7] text-gray-500">
            Please fill out the form below with your details, message and our
            team will get back to you as soon as possible.
          </p>

          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <input type="text" placeholder="First Name" className="h-10 w-full sm:w-1/2 rounded-md border border-gray-300 px-3 text-sm outline-none focus:border-lime-400" />
            <input type="text" placeholder="Last Name" className="h-10 w-full sm:w-1/2 rounded-md border border-gray-300 px-3 text-sm outline-none focus:border-lime-400" />
          </div>

          <div className="mt-3 flex flex-col sm:flex-row gap-3">
            <input type="text" placeholder="Mobile" className="h-10 w-full sm:w-1/2 rounded-md border border-gray-300 px-3 text-sm outline-none focus:border-lime-400" />
            <input type="email" placeholder="Email" className="h-10 w-full sm:w-1/2 rounded-md border border-gray-300 px-3 text-sm outline-none focus:border-lime-400" />
          </div>

          <textarea
            placeholder="Enter your message"
            rows="4"
            className="mt-3 w-full resize-none rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-lime-400"
          />

          <button
            type="button"
            className="mt-4 rounded-xl bg-lime-500 px-6 py-2 font-semibold text-black transition hover:bg-lime-400"
          >
            Send Message
          </button>
        </div>
      </div>

      {/* < Data/> */}

      <section className="mt-12 mb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mt-4 h-[280px] w-full overflow-hidden rounded-2xl border border-gray-200 shadow-sm md:h-[350px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.355151918356!2d74.63055437400037!3d26.476507478702846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396be7a96ee5702b%3A0xf428219d71a2b204!2sStar%20Infotech%20College!5e0!3m2!1sen!2sin!4v1788495205957!5m2!1sen!2sin"
              className="block h-full w-full border-0"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="ShopEase Location"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
