import  { useState, type FormEvent } from 'react'

const App = () => {

  const [name,setName] = useState("");
  const [phone,setPhone] = useState("");


  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  try {
    const respons = await fetch(
      "http://localhost:8000/api/getUser.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          phone: phone,
          name: name
        })
      }
    );

    const data = await respons.json();

    if (!respons.ok) {
      console.log("Server error:", data);
      return;
    }

    console.log("Success:", data);

  } catch (error) {
    console.log("Connection error:", error);
  }
};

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
      onSubmit={handleSubmit}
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

        <input 
        type="submit"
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
