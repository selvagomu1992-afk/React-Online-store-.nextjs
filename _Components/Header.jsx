import { LayoutGrid } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

function Header() {
  return (
    <div>
        
        <div className='flex'>
    <Image src='/logov.png' alt='logo'
    width={150}
    height={100}
    />
        
            <h2 className='flex gap-2 items-center border rounded-full bg-slate-200'>
                <LayoutGrid className='h-5 w-5'/>Catagory</h2>

        
        </div>
    </div>
  )
}

export default Header
