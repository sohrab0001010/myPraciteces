import React from 'react'

const Modal = () => {
  return (
    <div
      className='
      fixed
      inset-0
      z-50
      bg-black/40
      backdrop-blur-sm
      flex
      justify-center
      items-center
      '
    >
      <div
        className='
        bg-white
        rounded-xl
        shadow-2xl
        p-10
        min-w-80
        '
      >
        modal
      </div>
    </div>
  )
}

export default Modal