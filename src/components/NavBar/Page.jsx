import Link from "next/link";
import SearchInput from "./SearchInput";
import UserActionButton from "./UserActionButton";

const NavBar = () => {
  return (
    <div className="flex md:flex-row flex-col justify-between bg-indigo-500 text-white p-4">
      <Link href={"/"}>
        <h1 className="text-2xl">Ame Anime List</h1>
      </Link>
      <SearchInput />
      <UserActionButton />
    </div>
  );
};

export default NavBar;
