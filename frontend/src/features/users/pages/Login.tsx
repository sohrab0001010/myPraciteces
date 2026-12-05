import React, { useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router';

const Login = () => {

  const navigate = useNavigate();

  const [phone,setPhone] = useState("");
  const [email,setEmail] = useState("");

  const refPhone = useRef<HTMLInputElement>(null);
  const refEmail = useRef<HTMLInputElement>(null);

  const handleLogin = async (e:FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (phone === "" || email === "") {
      alert("please fill in all the fields")
      return
    }

    alert("success")

    try {
      const response = await fetch (
        "http://localhost:8000/api/auth/login.php",
        {
          method: "POST",
          headers: {"Content-Type" : "application/json"},
          body: JSON.stringify({phone,email})
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message)
        return
      }

      navigate("/user-page",{
        state: {
          name : data.user.name,
          phone : data.user.phone,
          email : data.user.email
        }
      })

    } catch (error) {
      console.log("informaition not received : ",error)
    }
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
        type="tel" 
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
        type="email" 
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