import  { useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router';

const Register = () => {

  const navigate = useNavigate();

  const [name,setName] = useState("");
  const [phone,setPhone] = useState("");
  const [email,setEmail] = useState("");

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const handleRegister = async (e:FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      name === "" ||
      phone === "" ||
      email === "" 
    ) {
      alert("تمام فیلد ها را پر کنید")

    } else {
      try {
        const response = await fetch(
          "http://localhost:8000/api/auth/register.php",
          {
            method: "POST",
            headers: {"Content-Type" : "application/json"},
            body: JSON.stringify({
              name: name,
              phone: phone,
              email: email
            })
          }
        );

        const data = await response.json();

        console.log(data)

        navigate("/user-page",{
          state: {
            name,
            phone,
            email
          }
        })

      } catch (error) {
        console.log("error in saving data : ",error);
      }

    }
  }

  return (
    <div
    className='
    h-screen
    bg-linear-to-b from-sky-300 via-sky-100 to-white
    flex
    flex-col
    justify-center
    items-center
    '
    >
      <form 
      onSubmit={handleRegister}
      className='
      flex
      flex-col
      items-center
      justify-center
      bg-white/30
      border
      border-white
      py-8
      px-6
      gap-8
      rounded-sm
      '
      action=""
      >
        <input 
        ref={nameRef}
        value={name}
        onChange={e => setName(e.target.value)}
        onKeyDown={e=>{
          if(e.key === "Enter" || e.key === "ArrowDown") {
            e.preventDefault();
            phoneRef.current?.focus()
          }
        }}
        placeholder='نام'
        dir='rtl'
        type="text" 
        className='
        bg-white
        text-xl
        text-gray-400
        border
        border-gray-100
        outline-none
        px-6
        py-2
        rounded-lg
        '
        />

        <input 
        ref={phoneRef}
        value={phone}
        onChange={e => setPhone(e.target.value)}
        onKeyDown={e => {
          if (e.key === "Enter" || e.key === "ArrowDown") {
            e.preventDefault();
            emailRef.current?.focus();

          } else if (e.key === "ArrowUp") {
            nameRef.current?.focus();
          }
        }}
        placeholder='شماره تلفن'
        dir='rtl'
        type="text" 
        className='
        bg-white
        text-xl
        text-gray-400
        border
        border-gray-100
        outline-none
        px-6
        py-2
        rounded-lg
        '
        />

        <input 
        ref={emailRef}
        value={email}
        onChange={e => setEmail(e.target.value)}
        onKeyDown={e => {
          if (e.key === "ArrowUp") {
            e.preventDefault()
            phoneRef.current?.focus();
          }
        }}
        placeholder='ایمیل'
        dir='rtl'
        type="text" 
        className='
        bg-white
        text-xl
        text-gray-400
        border
        border-gray-100
        outline-none
        px-6
        py-2
        rounded-lg
        '
        />

        <input 
        value={"REGISTER"}
        dir='rtl'
        type="submit" 
        className='
        bg-black
        text-xl
        text-gray-100
        border
        border-gray-100
        outline-none
        px-6
        py-2
        rounded-lg
        w-full
        cursor-pointer
        '
        />

      </form>
    </div>
  )
}

export default Register