import type { FunctionComponent } from "react";
import './Header.css';

export const Header: FunctionComponent = () => {
  return <>
    <header id="main-header">
      <nav>
        <ul>
          <li><img src="../../../public/icon.png" alt="" /></li>
        </ul>
        {/* <ul>
          <li><p>Accueil</p></li>
          <li><p>Liste</p></li>
          <li><p>Utilisateur</p></li>
        </ul> */}
        <ul>
          <li><p>Paramètres</p></li>
        </ul>
      </nav>
    </header>
  </>
}