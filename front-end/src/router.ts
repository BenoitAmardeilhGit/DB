import { createBrowserRouter } from "react-router-dom";
import { Component } from "react";
import App from "./App";
import { Home } from "./pages/Home";
import { Users } from "./pages/Users";
import { UserModify } from './components/layouts/UserModify/UserModify';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: '/users',
        Component: Users
      },
      {
        path: '/users/:id',
        Component: UserModify
      },
    ]
  }
])