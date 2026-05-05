import type { FunctionComponent } from "react";
import { Link } from "react-router-dom";

import './Menu.css';

export const Menu: FunctionComponent = () => {
  return <>
    <div id="main-menu">
      <div id="menu">
        <nav>
          <ul>
            <li>
              <Link to="/">Dashboard</Link>
            </li>
            <li>
              <Link to="/">Pokemons</Link>
            </li>
            <li>
              <Link to="/users">Utilisateurs</Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </>
}