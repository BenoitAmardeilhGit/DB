import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from './router.ts';
import App from './App.tsx';
import { Header } from './components/layouts/Header.tsx';
import { Menu } from './components/layouts/Menu.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <>
    <RouterProvider router={router}></RouterProvider>
  </>
)
