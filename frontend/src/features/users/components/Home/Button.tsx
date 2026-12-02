import React from 'react'
import { Link } from 'react-router';

type ButtonProps = {
    title: string;
    link: string;
}

const Button = ({title,link}: ButtonProps) => {
  return (
    <Link to={link}>
      <div
      className='
      bg-white/30
      border
      border-white
      py-3
      px-40
      rounded-sm
      text-xl
      text-gray-500
      cursor-pointer
      '
      >
        {title}
      </div>
    </Link>
  )
}

export default Button
