import React from 'react';
import { useCart } from "../Context/CartContext"
import { useNavigate } from 'react-router-dom';



const BillingUI = () => {

    const {cart , cartTotal} = useCart();

 
   

  return (
    <section className='min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8'>
        <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-6 text-sm font-medium hover:text-lime-300 px-4 py-3 text-white bg-black rounded-xl"
      >
        ← Back to Products
      </button>
      <div className='mx-auto w-full max-w-6xl'>
        <div className='mb-8'>
            <p className='text-sm font-medium uppercase tracking-widest text-gray-400'>CheckOut</p>
            <h1 className='mt-1 text-3xl font-bold text-gray-900 sm:text-4xl'>Billing And Checkout</h1>
            <p className='mt-2 text-sm text-gray-500'>Complete Your Details and Place your Order</p>
        </div>
        <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
            <div className='lg:col-span-2'>
                <div className='rounded-2xl border border-gray-200 bg-white p-6'>
                    <h2 className='text-xl font-semibold text-gray-900'>
                        Contact Information
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Enter your contact details.
                    </p>
                    <div className='mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2'>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">Full Name</label>
                            <input type="text" placeholder="Enter your full name" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-gray-400"/>
                        </div>
                         <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">Email Address</label>
                            <input type="email" placeholder="Enter your Email" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-gray-400"/>
                        </div>
                        <div>
                            <label className='mb-2 block text-sm font-medium text-gray-700'>Phone</label>
                            <input type='tel' placeholder='Enter your Number' className='w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-gray-400'/>
                        </div>
                    </div>
                </div>
                <div className='mt-6 rounded-2xl border border-gray-200 bg-white p-6'>
                    <h2 className="text-xl font-semibold text-gray-900">Delivery Address</h2>
                    <p className="mt-1 text-sm text-gray-500">Where should we deliver your order?</p>
                    <div className='mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2'>
                        <div className="sm:col-span-2">
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Address
                            </label>

                            <textarea
                                rows="3"
                                placeholder="Enter your complete address"
                                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-gray-400"
                            />
                        </div>
                        <div>
                            <lable className="mb-2 block text-sm font-medium text-gray-700">City</lable>
                            <input type='text' placeholder='Enter your City' className='w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-gray-400'/>
                        </div>
                         <div>
                            <lable className="mb-2 block text-sm font-medium text-gray-700">State</lable>
                            <input type='text' placeholder='Enter your State' className='w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-gray-400'/>
                        </div>
                         <div>
                            <lable className="mb-2 block text-sm font-medium text-gray-700">Pincode</lable>
                            <input type='text' placeholder='Enter your Pincode' className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-gray-400"/>
                        </div>
                    </div>
                </div>
                <div className='mt-6 rounded-2xl border border-gray-200 bg-white p-6'>
                    <h2 className='text-xl font-semibold text-gray-900'>Payment Method</h2>
                    <p className='mt-1 text-sm text-gray-500'>Choose your preferred payment method</p>
                    <div className='mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3'>
                        <lable className="flex cursor-pointer item-center gap-3 rounded-xl border border-gray-200 p-4">
                            <input type='radio' name='upi' value='online' className='-4 w-4'/>
                            <div>
                                <p className='text-sm font-medium text-gray-900'>Online payment</p>
                                <p className='mt-1 text-xs text-gray-500'>Pay securely using UPI apps like Google Pay, PhonePe or Paytm.</p>
                            </div>
                        </lable>
                    
                        <lable className="flex cursor-pointer item-center gap-3 rounded-xl border border-gray-200 p-4">
                            <input type='radio' name='payment' value='online' className='-4 w-4'/>
                            <div>
                                <p className='text-sm font-medium text-gray-900'>Cash On Delivery</p>
                                <p className='mt-1 text-xs text-gray-500'> Pay when your order is delivered.</p>
                            </div>
                        </lable>
                   
                        <lable className="flex cursor-pointer item-center gap-3 rounded-xl border border-gray-200 p-4">
                            <input type='radio' name='payment' value='online' className='-4 w-4'/>
                            <div>
                                <p className='text-sm font-medium text-gray-900'>Card / Net Banking</p>
                                <p className='mt-1 text-xs text-gray-500'>  Pay securely using your debit card, credit card or net banking.</p>
                            </div>
                        </lable>
                    </div>
                </div>
                
            </div>
            <div className="lg:sticky lg:top-24 lg:self-start rounded-2xl border border-gray-200 bg-white p-6">
                    <h2 className='text-xl font-semibold text-gray-900'>Order Summary</h2>
                    <div className='mt-6 rounded-xl bg-gray-50 p-4'>
                        <p className='text-sm text-gray-700'>Review your order before placing it.</p>
                        <div className='mt-4 space-y-3'>
                        {cart.map((item) => (
                            <div
                            key={item.id}
                            className='flex items-center gap-3 border-b border-gray-200 pb-3'
                        >
                            <img
                                src={item.thumbnail}
                                alt={item.name}
                                className='h-20 w-20 shrink-0 rounded-lg object-cover'
                            />

                            <div className='min-w-0 flex-1'>
                                <p className="text-sm font-medium text-gray-900">
                                    {item.name}
                                </p>

                                <p className="text-xs text-gray-500">
                                    Qty: {item.quantity}
                                </p>
                            </div>

                            <p className="shrink-0 text-sm font-medium text-gray-900">
                                ₹{item.price * item.quantity}
                            </p>
                        </div>
                           
                        ))}
                        </div>
                    </div>
                    <div className='mt-6 space-y-3 border-t border-gray-200 pt-5'>
                        <div className='flex justify-between text-sm'>
                            <span className='text-gray-500'>subtotal</span>
                            <span className='text-gray-900 font-medium'>₹{cartTotal}</span>
                        </div>
                    </div>
                     <div className='mt-6 space-y-3 border-t border-gray-200 pt-5'>
                        <div className='flex justify-between text-sm'>
                            <span className='text-gray-500'>shipping</span>
                            <span className='text-lime-500 font-medium'>Free</span>
                        </div>
                    </div>
                     <div className='mt-6 space-y-3 border-t border-gray-200 pt-5'>
                        <div className='flex justify-between text-sm'>
                            <span className='text-gray-500'>Total</span>
                            <span className='text-gray-900 font-medium'>₹{cartTotal}</span>
                        </div>
                    </div>
                        <button
                        type="button"
                        className="mt-6 w-full rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                        >
                        Place Order
                    </button>
            </div>
        </div>
      </div>
    </section>
  )
}

export default BillingUI
