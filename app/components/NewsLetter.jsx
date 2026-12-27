import React from 'react'

const NewsLetter = () => {
  return (
    <div className='w-full flex flex-col items-center justify-center h-60 border border-[#C6A15B]'>
      <h2 className='text-[38px] text-[#292525]'>Letters from the boutique</h2>
      <p className='text-gray-400 mt-3'>New weaves, trial dates and early access to offers.</p>
      <div className='flex gap-2 mt-5'>
        <input type="email" name="email" id="email" placeholder='Your email address' className='h-10 w-80 border px-3 placeholder:text-slate-300 placeholder:font-normal border-gray-300' />
        <button className='bg-primary text-white h-10 px-6'>Subscribe</button>
      </div>
    </div>
  )
}
export default NewsLetter