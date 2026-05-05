import { useEffect, useState, type FunctionComponent } from "react";
import { Header } from "../components/layouts/Users/Header/Header";

import './Users.css';
import { Body } from "../components/layouts/Users/Body/Body";

export type Users = {
  id: string,
  username: string,
  firstname: string,
  lastname: string,
  password: string,
  email: string,
  status: string,
  access: string,
  phone: string,
  location: string,
  createdAt?: string,
  updateAt?: string
}

export const Users: FunctionComponent = () => {

  const [users, setUsers] = useState<Users[]>([]);
  const [keys, setKeys] = useState<string[]>([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/users')
      .then(response => response.json())
      .then(json => {
        setUsers(json.data);
        const keys = Object.keys(json.data[0]).map(key => {
          return key
        })
        setKeys(keys)
      })
  }, [])

  return <>
    <div className="users-container">
      <Header
      users={users}></Header>
      <Body
        users={users}
        keys={keys}
      ></Body>
    </div>
  </>
}