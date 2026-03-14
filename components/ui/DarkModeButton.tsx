'use client'

import { useTheme } from 'next-themes'
import React from 'react'
import dynamic from 'next/dynamic'

const FaMoon = dynamic(() => import('react-icons/fa').then(mod => mod.FaMoon), { ssr: false })
const FaSun = dynamic(() => import('react-icons/fa').then(mod => mod.FaSun), { ssr: false })


function DarkModeButton() {

    const { theme, setTheme } = useTheme()

  return (
    <button 
    onClick={()=>setTheme(theme==='light'?'dark':'light')}>
        {theme === 'light' ?<FaMoon className="w-7 h-7"/> : <FaSun className="w-7 h-7"/> }
    </button>
  )
}

export default DarkModeButton