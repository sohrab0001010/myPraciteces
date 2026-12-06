import { useEffect, useState } from 'react'
import Users from '../components/Admin/Users'

type UserData = {
  id: number;
  name: string;
  phone: string;
  email: string;
}

const Admin = () => {

  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const getUsers = async () => {
      try {

        const response = await fetch(
          "http://localhost:8000/api/admin/users.php"
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message);
        }

        setUsers(data.users);

      } catch (error) {
        console.log("Error receiving users:", error);
      } finally {
        setLoading(false);
      }
    };

    getUsers();

  }, []);

  if (loading) {
    return <div>در حال دریافت اطلاعات کاربران...</div>;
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
          />
        ))
      }
    </div>
  )
}

export default Admin