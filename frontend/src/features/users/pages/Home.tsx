import React from 'react'
import Button from '../components/Home/Button'

const Home = () => {
  return (
    <div
    className='
    h-screen
    bg-linear-to-b from-sky-300 via-sky-100 to-white
    flex
    flex-col
    items-center
    justify-center
    gap-8
    '
    >
      <Button
      title="ثبت نام"
      link="/register"
      />

      <Button
      title="ورود کاربر"
      link="/login"
      />

      <Button
      title="ورود ادمین"
      link="/login-admin"
      />

    </div>
  )
}

export default Home