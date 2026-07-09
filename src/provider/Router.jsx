import App from '../component/App'
import Main from '../component/Main';
import Menu from '../component/Menu';
import Contact from '../component/Contact';
import Error from '../component/Error';
import { createBrowserRouter, Navigate, redirect } from 'react-router';

const router = createBrowserRouter([
  {path: '/', Component: App, children: [
    // {index: true,  element: <Navigate to='/menu' /> }, 
    {index: true, loader: () => redirect("/menu") }, 
    {path: '/main', Component: Main }, 
    {path: '/menu', Component: Menu }, 
    {path: '/contact', Component: Contact }, 
    {path: '*', Component: Error }, 
  ]}
])

export default router