import React, { use } from "react";

const UserCart = ({ usersPromise }) => {
  const users = use(usersPromise);
  return (
    <div className=" grid grid-cols-3 gap-5 p-10">
      
      {
       users.map(user => (
        <div key={user.id} className="border-2">            
          <h2>name: {user.name} </h2>
          <h2>email: {user.email}</h2>
        </div>
       ))
      }
    </div>
  );
};

export default UserCart;
