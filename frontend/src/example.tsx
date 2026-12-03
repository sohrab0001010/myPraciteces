import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import Information from '../components/User/Information'

type UserData = {
  id: number;
  name: string;
  phone: string;
  email: string;
}

const User = () => {

  const location = useLocation();

  const phone = location.state?.phone;

  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const getProfile = async () => {
      try {
        const response = await fetch(
          "http://localhost:8000/api/user/profile.php",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ phone })
          }
        );

        const data = await response.json();

        if (!response.ok) {
          alert(data.message);
          return;
        }

        setUser(data.user);

      } catch (error) {
        console.log("Connection Error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (phone) {
      getProfile();
    } else {
      setLoading(false);
    }

  }, [phone]);

  if (loading) {
    return <div>در حال دریافت اطلاعات...</div>;
  }

  if (!user) {
    return <div>اطلاعات کاربر دریافت نشد.</div>;
  }

  return (
    <div
      dir="rtl"
      className="
      min-h-screen
      bg-linear-to-b from-sky-300 via-sky-100 to-white
      flex
      flex-col
      gap-8
      p-20
      "
    >
      <Information
        title="نام کاربر"
        valueTitle={user.name}
      />

      <Information
        title="شماره تلفن"
        valueTitle={user.phone}
      />

      <Information
        title="ایمیل"
        valueTitle={user.email}
      />
    </div>
  );
};

export default User;