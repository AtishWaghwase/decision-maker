import React, { useEffect, useState } from 'react'

export default function App() {
  const [selection, setSelection] = useState('none')
  const bgColor = selection === 'none' ? '#202020' : selection === 'yes' ? '#63D271' : '#E64A33'

  useEffect(() => {
    const metaThemeColor = document.querySelector('meta[name="theme-color"]')
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', bgColor)
    }
  }, [bgColor])

  return (
    <div
      className={`relative w-full h-[100dvh] overflow-hidden transition-colors duration-300 ease-out select-none font-sans
        ${selection === 'none' ? 'bg-[#202020]' : selection === 'yes' ? 'bg-[#63D271]' : 'bg-[#E64A33]'}
      `}
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      <div className="absolute inset-0 z-10 flex flex-col">
        <button
          className={`w-full outline-none focus:outline-none transition-all duration-300 cursor-pointer ${
            selection === 'yes' ? 'flex-grow' : selection === 'no' ? 'h-0 flex-none opacity-0 pointer-events-none' : 'flex-1'
          }`}
          onClick={() => setSelection(selection === 'yes' ? 'none' : 'yes')}
          aria-label="Yes"
        />
        <button
          className={`w-full outline-none focus:outline-none transition-all duration-300 cursor-pointer ${
            selection === 'no' ? 'flex-grow' : selection === 'yes' ? 'h-0 flex-none opacity-0 pointer-events-none' : 'flex-1'
          }`}
          onClick={() => setSelection(selection === 'no' ? 'none' : 'no')}
          aria-label="No"
        />
      </div>

      <div
        className={`absolute left-0 w-full text-center pointer-events-none transition-all duration-300 ease-out
          ${selection === 'yes' ? 'top-1/2 -translate-y-1/2 opacity-100 scale-110' :
            selection === 'no' ? 'top-1/4 -translate-y-1/2 opacity-0 scale-95' :
            'top-1/4 -translate-y-1/2 opacity-100 scale-100'
          }
        `}
      >
        <span className="text-[5.5rem] font-bold text-[#E5E5E5] tracking-wide">Yes</span>
      </div>

      <div
        className={`absolute left-0 w-full text-center pointer-events-none transition-all duration-300 ease-out
          ${selection === 'no' ? 'top-1/2 -translate-y-1/2 opacity-100 scale-110' :
            selection === 'yes' ? 'top-3/4 -translate-y-1/2 opacity-0 scale-95' :
            'top-3/4 -translate-y-1/2 opacity-100 scale-100'
          }
        `}
      >
        <span className="text-[5.5rem] font-bold text-[#E5E5E5] tracking-wide">No</span>
      </div>
    </div>
  )
}
