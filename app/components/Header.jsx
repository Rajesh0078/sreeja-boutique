import { Cart, Favorite, User } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import React from 'react'
import { Link } from 'react-router'

const Header = () => {
  return (
    <div className='py-3 px-10 border-b border-b-slate-200 grid grid-cols-3 items-center'>
      <div className='flex gap-8 text-[15px'>
        <Link to={'/bridal-collection'} >Bridal Collection</Link>
        <Link to={'/sarees'} >Sarees</Link>
        <Link to={'/jewellery'} >Jewellery</Link>
      </div>
      <Link to="/">
        <h1 className='font-brand text-primary text-3xl font-bold text-center'>Sreeja's Bridal Boutique</h1>
      </Link>
      <div className='flex gap-6 justify-end'>
        <Link to={'/user'}>
          <HugeiconsIcon size={22} icon={User} />
        </Link>
        <Link to={'/wishlist'}>
          <HugeiconsIcon size={22} icon={Favorite} />
        </Link>
        <Link to={'/cart'}>
          <HugeiconsIcon size={22} icon={Cart} />
        </Link>
      </div>
    </div>
  )
}

export default Header