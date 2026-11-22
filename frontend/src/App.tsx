function App() {


  return (
    <div
    className="
    h-screen
    bg-[radial-gradient(ellipse_at_20%_20%,_#ffffff_0%,_transparent_45%),radial-gradient(ellipse_at_80%_30%,_#e0f2fe_0%,_transparent_40%),linear-gradient(135deg,_#bae6fd,_#7dd3fc,_#60a5fa)]
    flex
    flex-col
    justify-center
    items-center
    "
    >
      <form 
      onSubmit={e => e.preventDefault()}
      action=""
      className="
      border
      border-white
      radiuse-xl
      bg-[rgba(100,100,100,0.1)]
      flex
      flex-col
      justify-center
      items-center
      gap-8
      px-6
      py-8
      rounded-sm
      "
      >

        <input 
        dir="rtl"
        type="text" 
        className="
        bg-white
        rounded-sm
        text-xl
        text-gray-500
        px-4
        py-2
        outline-none
        border-none
        "
        />

        <input 
        onClick={e => console.log('hello')}
        type="submit" 
        value="confirm"
        className="
        bg-black
        text-gray-500
        w-full
        px-4
        py-2
        rounded-sm
        cursor-pointer
        duration-300
        hover:text-gray-100
        "
        />
      </form>
    </div>
  )
}

export default App