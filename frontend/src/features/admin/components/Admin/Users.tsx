
import { Trash2, ArrowUpCircle } from 'lucide-react'


type usersProps = {
    name: string;
    phone: string;
    email: string;
    role: string;
    onGet: () => void
}
const Users = ({name,phone,email,role}: usersProps) => {


  const deleteUser = async () => {
    if (role === "ADMIN") {
      alert("admin cannot be removed")
      return
    }

    try {

      const response = await fetch(
        "http://localhost:8000/api/admin/delete-user.php",
        {
          method: "DELETE",
          headers: {"Content-Type" : "application/json"},
          body: JSON.stringify({phone:phone})
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message)
        return
      }

    }
  }

  return (
    <div
      dir="rtl"
      className="
        w-full max-w-5xl
        bg-white/40
        backdrop-blur-xl
        border border-white/80
        shadow-xl shadow-sky-900/10
        rounded-2xl
        p-5
        flex flex-col md:flex-row
        items-center
        gap-6
      "
    >

      {/* User Information */}
      <div className="w-full overflow-x-auto rounded-xl">
        <table className="w-full min-w-125 table-fixed text-center">

          <thead className="bg-sky-200/70 text-sky-950">
            <tr>
              <th className="p-4 font-bold">نام</th>
              <th className="p-4 font-bold">شماره تلفن</th>
              <th className="p-4 font-bold">ایمیل</th>
              <th className="p-4 font-bold">نقش</th>
            </tr>
          </thead>

          <tbody className="bg-white/70 text-gray-700">
            <tr>
              <td className="p-4 font-semibold">{name}</td>
              <td className="p-4 font-medium" dir="ltr">
                {phone}
              </td>
              <td className="p-4 font-medium" dir="ltr">
                {email}
              </td>
              <td className="p-4 font-medium" dir="ltr">
                {
                  role === "ADMIN"?"ادمین" : "کاربر"
                }
              </td>
            </tr>
          </tbody>

        </table>
      </div>

      {/* Action Buttons */}
      <div className="
        flex flex-row
        items-center
        justify-center
        gap-3
        shrink-0
      ">

        <button
          onClick={deleteUser}
          className="
            flex items-center justify-center gap-2
            bg-rose-600 hover:bg-rose-700
            text-white font-bold
            px-5 py-3
            rounded-xl
            shadow-lg shadow-rose-600/20
            transition-all duration-200
            hover:-translate-y-1
            active:scale-95
            cursor-pointer
          "
        >
          <Trash2 size={18} />
          DELETE
        </button>

        <button
          className="
            flex items-center justify-center gap-2
            bg-slate-900 hover:bg-slate-800
            text-white font-bold
            px-5 py-3
            rounded-xl
            shadow-lg shadow-slate-900/20
            transition-all duration-200
            hover:-translate-y-1
            active:scale-95
            cursor-pointer
          "
        >
          <ArrowUpCircle size={18} />
          UPGRADE
        </button>

      </div>

    </div>
  )
}

export default Users
