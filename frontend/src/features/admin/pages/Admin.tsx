import { useEffect, useState } from "react"
import users from "../../../user.ts"
import Users from '../components/Admin/Users.tsx'

type UserData = {
  id: number,
  name: string,
  phone: string,
  email: string
}

const Admin = () => {

  const [user,setUser] = useState<UserData[]>([])
  const [loading,setLoading] = useState(true);


  useEffect(() => {

    const getUser = async () => {

      

    }

  },[])

  if (loading) {
    return <div>در حال دریافت اطلاعات</div>
  }

  return (
    <div
    dir='rtl'
    className='
    bg-linear-to-b from-sky-300 via-sky-100 to-white
    min-h-screen
    py-10
    px-20
    flex
    flex-col
    gap-12
    '
    >
      {
        users.map((item,index) => (

          <Users
          key={index}
          name={item.name}
          phone={item.phone}
          email={item.email}
          />
        ))
      }
    </div>
  )
}

export default Admin