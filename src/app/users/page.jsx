import UserCart from "@/app/components/Cart";
import { Suspense } from "react";

const getUsers = async() => {
  const res = await fetch("http://localhost:8000/users");
  return await res.json();
}

const UsersPage = async () => {
  const usersPromise = getUsers();

  return (
    <div className="gird grid-cols-4">
  
      <Suspense fallback={<div>Loading..</div>} >
        <UserCart usersPromise={usersPromise}  ></UserCart>
      </Suspense>
      
    </div>
  );
};

export default UsersPage;
