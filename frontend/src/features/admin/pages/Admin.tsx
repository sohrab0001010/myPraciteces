import { useEffect, useState } from "react"
import users from "../../../user.ts"
import Users from '../components/Admin/Users.tsx'

type UserData = {
  id: number,
  name: string,
  phone: string,
  email: string,
  role: string
}

const Admin = () => {

  const [users,setUsers] = useState<UserData[]>([])
  const [loading,setLoading] = useState(true);


  useEffect(() => {

    const getUser = async () => {

      try {

        const response = await fetch(
          "http://localhost:8000/api/admin/user.php",
        );

        const data = await response.json();

        if (!response.ok) {
          alert(data.message)
          return
        }

        setUsers(data.users);

      } catch (error) {
        console.log("error receiving users : ",users)

      } finally {
        setLoading(false)
      }
    }

    getUser();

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
        users.map((item) => (

          <Users
          key={item.id}
          name={item.name}
          phone={item.phone}
          email={item.email}
          role={item.role}
          onGet={getUser}
          />
        ))
      }
    </div>
  )
}

export default Admin