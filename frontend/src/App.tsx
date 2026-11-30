import React, { useState } from 'react'

const App = () => {

  const [name,setName] = useState("");
  const [phone,setPhone] = useState("");

  return (
    <div
    className='
    bg-sky-200
    h-screen
    flex
    flex-col
    justify-center
    items-center
    '
    >
      <form 
      action=""
      className='
      bg-white/30
      flex
      flex-col
      justify-center
      items-center
      gap-8
      px-6
      py-4
      
      '
      >

        <input 
        onChange={e => setName(e.target.value)}
        dir='rtl'
        value={name}
        type="text"
        className='
        bg-white
        text-2xl
        px-4
        py-2
        rounded-sm
        text-gray-400
        border-none
        outline-none
        font-medium
        ' 
        />

        <input 
        onChange={e => setPhone(e.target.value)}
        dir='rtl'
        value={phone}
        type="text"
        className='
        bg-white
        text-2xl
        px-4
        py-2
        rounded-sm
        text-gray-400
        border-none
        outline-none
        font-medium
        ' 
        />

        <input type="submit"
        value="confirm"
        className='
        bg-black
        text-2xl
        px-4
        py-2
        rounded-sm
        text-gray-100
        cursor-pointer
        w-full
        '
        />

      </form>
    </div>
  )
}

export default App
