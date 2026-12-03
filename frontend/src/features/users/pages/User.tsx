import Information from '../components/User/Information'



const User = () => {
  return (
    <div
    dir='rtl'
    className='
    min-h-screen
    bg-linear-to-b from-sky-300 via-sky-100 to-white
    flex
    flex-col
    gap-8
    p-20
    '
    >
      <Information
      title="نام کاربر"
      valueTitle='sohrab'
      />
      <Information
      title="شماره تلفن"
      valueTitle='09162019117'
      />
      <Information
      title="ایمیل"
      valueTitle='sohrabg1024@gmail.com'
      />
    </div>
  )
}


export default User