import { type FunctionComponent } from "react";
import { formatedDate, formatedPhone } from "../../../../tools/formate";
import { useNavigate } from "react-router-dom";
import { Users } from "../../../../pages/Users";
import './Body.css';

type Props = {
  users: Users[],
  keys: string[]
}

export const Body: FunctionComponent<Props> = ({users, keys}) => {

  const navigate = useNavigate();

  const selectedUser = (user: Users) => {
    navigate(`/users/${user.id}`)
  }

  return <>
    <div className="body-container">
      <div className="body-content">
        <table>
          <thead>
            <tr>
              <th><input type="checkbox" name="" id="" /></th>
              {
                keys.map(k => {
                  return <th>{ k }</th>
                })
              }
            </tr>
          </thead>
          <tbody>
            {
              users.map((user: Users) => {
                return <tr key={user.id} onClick={() => selectedUser(user)}>
                  <td ><input type="checkbox" name="" id="" /></td>
                  {
                    Object.keys(user).map((key: string) => {
                      if (key === 'status') {
                        return <td>
                          <p className={user[key as keyof Users]}>{user[key as keyof Users]}</p>
                        </td>
                      } else if(key === 'createdAt' || key === 'updatedAt'){
                        return <td>{formatedDate(user[key as keyof Users] as string)}</td> 
                      } else if (key === 'phone') {
                        return <td>{formatedPhone(user[key as keyof Users] as string)}</td>
                      }
                      else {
                        return <td>{user[key as keyof Users]}</td> 
                      }

                    })
                  }
                </tr>
              })
            }
          </tbody>
        </table>
      </div>
    </div>
  </>
}