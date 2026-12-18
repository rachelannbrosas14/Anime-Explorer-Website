import { createBrowserRouter } from "react-router-dom"
import App from "../App"
import Home from "../pages/home/home"
import About from "../pages/about/about"
import Contact from "../pages/contact/contact"


const router =  createBrowserRouter([
    {
        path: '/',
        element: <App/>,
        children: [
          { index: true, element: <Home/> },
          { path: 'about', element: <About/> },
          { path: 'contact', element: <Contact/> }
        ]
        

    }

])

export default router
