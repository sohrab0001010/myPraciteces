
type InformationProps = {
    title: string;
    valueTitle: string;
    setShowModal: (value: string) => void;
    field: string;
    setKeyField: (value: string) => void;
}


const Information = ({setKeyField,field,title,valueTitle,setShowModal}:InformationProps) => {


  return (
    <div
    className='
    flex
    gap-4
    '
    >
      
      <div 
      dir='rtl'
      className="
      title
      bg-white/30
      px-20
      py-4
      border
      border-white
      rounded-lg
      text-gray-500
      w-100
      "
      >
        <span>{title} : </span>
        <span>{valueTitle}</span>
      </div>

    <button
    onClick={() => {
      setShowModal(title);
      setKeyField(field)
    }}
    className='
    bg-linear-to-br from-slate-300 via-sky-200 to-blue-400
    px-4
    text-sky-800
    rounded-lg
    cursor-pointer
    '
    >
        تغییر
    </button>
    </div>
  )
}

export default Information
