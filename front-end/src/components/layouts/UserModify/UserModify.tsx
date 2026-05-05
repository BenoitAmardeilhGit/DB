import { useEffect, useRef, useState, type FunctionComponent } from "react";
import { useParams } from "react-router-dom";
import type { Users } from "../../../pages/Users";
import { useNavigate } from "react-router-dom";

import './UserModify.css';

export const UserModify: FunctionComponent = () => {

  const [user, setUser] = useState<Users | null>(null);
  const [error, setError] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");

  const formRef = useRef<HTMLFormElement>(null);

  const params = useParams()
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:3000/api/users/${params.id}`)
      .then(response => response.json())
      .then((json: { message: string, data: Users, error: boolean }) => {
        if (json) {
          setError(json.error)
          setMessage(json.message)
          setUser(json.data)
        }
      })
  }, [])

  const backButton = () => {
    navigate(`/users`)
  }

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = e.target;
  const key = name.replace("user_", "");

  setUser(prev =>
    prev
      ? {
          ...prev,
          [key]: value
        }
      : null
  );
};

  const submit = (e: any) => {
    e.preventDefault()
    fetch(`http://localhost:3000/api/users/${user.id}`, {
      method: 'PUT',
      headers: {
        'Content-type': 'application/json'
      },
      body: JSON.stringify(user)
    })
      .then(response => response.json())
      .then(json => console.log(json))
  }

  const cancel = (e: any) => {
    e.preventDefault()
  }

  return <>
    {
      (error) ? <>
        <div className="error-message">
          <p>404</p>
          <p>Oops ! {message}</p>
          <p onClick={backButton}>Retour</p>
        </div>    
      </> :
        (!user) ?
          <>
          <p>Errur</p>
          </>
          :
        <>
          <div className="container-information">
            
            <div className="header-user">
                
              <div>
                  <aside>
                    <p>User - </p>
                    <p>{ user.firstname } &nbsp;</p>
                    <p> { user.lastname } - </p>
                    <p>ID { user.id } </p>
                  </aside>
                </div>
                
                <div>
                  <p className={user.status}> { user.status } </p>
                </div>

            </div>
            
              <form action="" ref={formRef}>
                
                <input type="hidden" name="user_id" value={user.id}/>

              <div className="personnal-information">

                <div>
                  <h1>Information personnelle</h1>
                </div>
                  
                <div className="container">
                  <div className="box">
                    <div>
                      <label htmlFor="lastname">Nom</label>
                    </div>
                    <div>
                      <input type="text" name="user_lastname" value={user.lastname} onChange={handleChange}/>
                    </div>
                  </div>
                  <div className="box">
                    <div>
                      <label htmlFor="firstname">Prénom</label>
                    </div>
                    <div>
                      <input type="text" name="user_firstname" value={user.firstname} onChange={handleChange}/>
                    </div>
                  </div>
                </div>

                <div className="container">
                  <div className="box">
                    <div>
                      <label htmlFor="location">Location</label>
                    </div>
                    <div>
                      <input type="text" name="user_location" value={user.location} onChange={handleChange}/>
                    </div>
                  </div>
                  <div className="box">
                    <div>
                      <label htmlFor="status">Status</label>
                    </div>
                    <div>
                      <input type="text" name="user_status" value={user.status} onChange={handleChange}/>
                    </div>
                  </div>
                </div>
                  
                <div className="container">
                  <div className="box">
                    <div>
                      <label htmlFor="access">Accès</label>
                    </div>
                    <div>
                      <input type="text" name="user_access" value={user.access} onChange={handleChange}/>
                    </div>
                  </div>
                  <div className="box">
                    <div>
                      <label htmlFor="createdAt">Ajouter le</label>
                    </div>
                    <div>
                      <input type="text" name="user_createdAt" value={user.createdAt} onChange={handleChange}/>
                    </div>
                  </div>
                </div>
                  
              </div>
                
              <div className="contact-information">

                <div>
                  <h1>Contact Information</h1>
                </div>
                  
                <div className="container">
                  <div className="box">
                    <div>
                      <label htmlFor="email">Email</label>
                    </div>
                    <div>
                      <input type="text" name="user_email" value={user.email} onChange={handleChange}/>
                    </div>
                  </div>
                  <div className="box">
                    <div>
                      <label htmlFor="username">Identifiant</label>
                    </div>
                    <div>
                      <input type="text" name="user_username" value={user.username} onChange={handleChange}/>
                    </div>
                  </div>
                </div>

                <div className="container">
                  <div className="box">
                    <div>
                      <label htmlFor="phone">Téléphone</label>
                    </div>
                    <div>
                      <input type="text" name="user_phone" value={user.phone} onChange={handleChange}/>
                    </div>
                  </div>
                  <div className="box">
                    <div>
  
                    </div>
                    <div>

                    </div>
                  </div>
                </div>
              
              </div>
                
              <div className="contact-button">
                  <div className="box-button">
                    <button className="cancel" onClick={(e) => cancel(e)}>Annuler</button>
                    <button className="save" onClick={(e) => submit(e)}>Enregistrer</button>
                </div>
              </div>
                  
            </form>

        </div>
      </>
    }
  </>
}