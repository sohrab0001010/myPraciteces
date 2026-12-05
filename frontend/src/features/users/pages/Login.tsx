import React, { useRef, useState, type FormEvent } from 'react'

const Login = () => {

  const [phone,setPhone] = useState("");
  const [email,setEmail] = useState("");

  const refPhone = useRef<HTMLInputElement>(null);
  const refEmail = useRef<HTMLInputElement>(null);

  const handleLogin = async (e:FormEvent<HTMLInputElement>) => {
    e.preventDefault();

    if (phone === "" || email === "") {
      alert("please fill in all the fields")
      return
    }

    alert("success")
  }

  return (
    <div
    className='
    min-h-screen
    bg-linear-to-b from-sky-300 via-sky-100 to-white
    flex
    flex-col
    justify-center
    items-center
    '
    >
      
      <form 
      onSubmit={handleLogin}
      action=""
      className='
      bg-white/30
      px-6
      py-8
      border
      border-white
      rounded-sm
      flex
      flex-col
      justify-center
      items-center
      gap-8
      '
      >

        <input 
        ref={refPhone}
        value={phone}
        onChange={e => setPhone(e.target.value)}
        onKeyDown={e => {
          if (e.key === "Enter" || e.key === "ArrowDown") {
            e.preventDefault();
            refEmail.current?.focus();
          }
        }}
        placeholder='شماره تلفن'
        dir='rtl'
        type="text" 
        className='
        bg-white
        outline-none
        border
        border-gray-200
        p-2
        text-xl
        rounded-sm
        text-gray-500
        '
        />

        <input 
        ref={refEmail}
        value={email}
        onChange={e => setEmail(e.target.value)}
        onKeyDown={e => {
          if (e.key === "ArrowUp") {
            refPhone.current?.focus();
          }
        }}
        placeholder='ایمیل'
        dir='rtl'
        type="text" 
        className='
        bg-white
        outline-none
        border
        border-gray-200
        p-2
        text-xl
        rounded-sm
        text-gray-500
        '
        />

        <input 
        dir='rtl'
        type="submit" 
        value={"confirm"}
        className='
        bg-black
        outline-none
        p-2
        text-xl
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

export default Login