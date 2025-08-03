import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Footer from "./components/footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import About from "./pages/About/About";
import Contacts from "./pages/Contacts/Contacts";
import Home from "./pages/Home/Home";
import Portifolio from "./pages/Portifolio/Portifolio";
import MainLayOut from "./pages/MainLayOut/MainLayOut";
import { Children } from "react";

function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <MainLayOut />,

      children: [
        { index: true, element: <Home /> },
         { path: 'home', element: <Home /> },
        { path: "/about", element: <About /> },
        { path: "/portifolio", element: <Portifolio /> },
        { path: "/contacts", element: <Contacts /> },
      ],
    },
  ]);

  return <RouterProvider router={routes} />;
}

export default App;
