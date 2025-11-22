import React from "react";

const UserList = React.memo(function UserList({ users, onSelect }) {
  console.log("Рендер UserList");
  
  return (
    <ul>
      {users.map((user) => (
        <li key={user} onClick={() => onSelect(user)}>
          {user}
        </li>
      ))}
    </ul>
  );
});

export default UserList;
