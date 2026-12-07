import { useState } from "react"


type ModalProps = {
  setShowModal: (value: string) => void;
  keyField: string;
  phone: string;
  onUpdate: (field: string, value: string) => void;
}

const Modal = ({onUpdate,phone,keyField,setShowModal}:ModalProps) => {

  const [newValue,setNewValue] = useState("");
  

  const changeField = async () => {
    
    try {
      const response = await fetch(
        "http://localhost:8000/api/user/update-profile.php",
        {
          method: "PATCH",
          headers: {"Content-Type" : "application/json"},
          body: JSON.stringify({
            phone: phone,
            field: keyField,
            value: newValue
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return
      }

      onUpdate(keyField, newValue);
      setShowModal("");

    } catch (error) {
      console.log("update error : ",error)
    }
  }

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
        bg-white/20
        rounded-xl
        shadow-2xl
        p-10
        min-w-80
        border
        border-white
        flex
        flex-col
        gap-8
        '
      >
        <input 
        value={newValue}
        onChange={e => setNewValue(e.target.value)}
        dir='rtl'
        type="text" 
        className='
        bg-white
        w-full
        text-3xl
        py-2
        px-4
        rounded-sm
        text-gray-500
        outline-none
        '
        />

        <div
        className='
        flex
        justify-center
        gap-8
        '
        >
          <button
          onClick={changeField}
          className='
          bg-green-600
          w-20
          h-8
          rounded-sm
          text-gray-100
          cursor-pointer
          '
          >confirm</button>
          <button
          onClick={() => setShowModal("")}
          className='
          bg-red-600
          w-20
          h-8
          rounded-sm
          text-gray-100
          cursor-pointer
          '
          >close</button>
        </div>
      </div>
    </div>
  )
}

export default Modal