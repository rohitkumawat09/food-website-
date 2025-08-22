
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';

import Home from './Home';
import { Contact } from './Contact'; 
import Food from './Foodmenu';
import { First } from './First';
import  AboutPage  from "./About"; 
import Service from './Service';

const router = createBrowserRouter([
  {
    path: '/',
    element: <First />, 
    children: [
      { index: true, element: <Home /> },           
      { path: 'Food', element: <Food /> },          
      { path: 'contact', element: <Contact /> },    
      { path: 'about', element: <AboutPage /> }, 
      { path: 'Service', element: <Service /> },     
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
