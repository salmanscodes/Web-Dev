import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import {
  createBrowserRouter,
  RouterProvider,
  Route,
  createRoutesFromElements,
} from "react-router-dom";

import App from "./App.jsx";
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import Contact from "./Pages/Contact.jsx";
import NotFound from "./Pages/NotFound.jsx";
import User from "./Pages/User.jsx"
import Github,{githubData} from "./Pages/Github.jsx";
import "./index.css";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <App />,

//     children: [
//       {
//         path: "",
//         element: <Home />,
//       },

//       {
//         path: "about",
//         element: <About />,
//       },

//       {
//         path: "contact",
//         element: <Contact />,
//       },

//       {
//         path: "github",
//         element: <Github />,
//         loader:githubData,
//       },

//       {
//         path: "*",
//         element:<NotFound/>,
//       },

//       {
//         path:"user/:userid",
//         element:<User/>,
//       },
//     ],
//   },
// ]);

const router = createBrowserRouter(
     createRoutesFromElements(
  <Route path="/"element={<App/>}>
    <Route path="" element={<Home/>}/>
    <Route path="about" element={<About/>}/>
    <Route path="contact" element={<Contact/>}/>
    <Route path="github" element={<Github/>} loader={githubData}/>
    <Route path="user/:userid" element={<User/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Route>
     )
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);