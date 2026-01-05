"use client";
import React, { useEffect, useState } from "react";

// [
//   {
//     "id": 1,
//     "name": "Leanne Graham",
//     "username": "Bret",
//     "email": "Sincere@april.biz",
//     "address": {
//       "street": "Kulas Light",
//       "suite": "Apt. 556",
//       "city": "Gwenborough",
//       "zipcode": "92998-3874",
//       "geo": {
//         "lat": "-37.3159",
//         "lng": "81.1496"
//       }
//     },
//     "phone": "1-770-736-8031 x56442",
//     "website": "hildegard.org",
//     "company": {
//       "name": "Romaguera-Crona",
//       "catchPhrase": "Multi-layered client-server neural-net",
//       "bs": "harness real-time e-markets"
//     }
//   },
// ]

interface Users {
  id: string;
  name: string;
  email: string;
  phone: string;
}

const UserListing = () => {
  const [users, setUsers] = useState<Users[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        const data = await response.json();
        setUsers(data);
        console.log(data);
      } catch (e: any) {
        console.log(e);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h1>Users Directory</h1>
      <table style={{ border: "1px solid black" }}>
        <tr style={{ border: "1px solid black" }}>
          <th>id</th>
          <th>email</th>
          <th>Name</th>
          <th>phone</th>
        </tr>
        {users.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.email}</td>
            <td>{item.name}</td>
            <td>{item.phone}</td>
            <td>
              <button>View</button>
            </td>
          </tr>
        ))}
        <td></td>
      </table>
    </div>
  );
};

export default UserListing;
