import { getUserSession } from "@/libs/auth-libs";
import Link from "next/link";

const UserActionButton = async () => {
  const user = await getUserSession();
  console.log(user)
  const action = user ? "api/auth/signout" : "api/auth/signin";
  const label = user ? "Sign Out" : "Sign In";

  return (
    <div className="gap-2 flex justify-between text-white">
      {user ? 
        <Link
          href={"dashboard/user"}
          className="px-12 py-1 bg-cyan-500 transition-all hover:text-black"
        >
          Dashboard
        </Link>
       : null}
      <Link
        href={action}
        className="px-12 py-1 bg-cyan-500 transition-all hover:text-black"
      >
        {label}
      </Link>
    </div>
  );
};

export default UserActionButton;
