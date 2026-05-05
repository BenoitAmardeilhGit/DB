import { Header } from './components/layouts/Header';
import { Menu } from './components/layouts/Menu';
import { Outlet } from 'react-router-dom';

import './App.css';

function App() {
  return (
    <>
    <div id="main-container">
      <Header></Header>
      <div id="app">
        <Menu></Menu>
          <div id="content-body">
            <Outlet></Outlet>
          </div>
      </div>
    </div>
    </>
  )
}

export default App
