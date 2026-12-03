// // import { useState } from "react";

// // function App() {
// //   const [page, setPage] = useState("home");

// //   return (
// //     <>
// //       <button onClick={() => setPage("home")}>
// //         Home
// //       </button>

// //       <button onClick={() => setPage("about")}>
// //         About
// //       </button>

// //       {page === "home" && <h1>Home Page</h1>}
// //       {page === "about" && <h1>About Page</h1>}
// //     </>
// //   );
// // }
// // export default App;
// import { Routes, Route} from "react-router";
// import Home from "./Pages/Home";
// import About from "./Pages/About";
// import Contact from "./Pages/Contact";
// import Navbar from "./Pages/Navbar";
// import NotFound from "./Pages/NotFound";
// import Github from "./Pages/Github";
// import { githubInfoLoader } from "./Pages/Github";
// // ==Routes== is a container that looks at the current URL, 
// // finds the best matching route, and renders its corresponding element.
// // ==Route== defines the URL pattern and the React element to render when that pattern matches.

// // element
// // The element prop accepts a React element, which is why we write element={<About />}
// // following only we have defined routes , but we haven't added actual navigation links to our application.

// // function App(){
// //   return (
// //     <Routes>
// //       <Route path="/" element={<Home />} />
// //       <Route path="/about" element={<About />} />
// //       <Route path="/contact" element={<Contact />} />
// //     </Routes>
// //   )
// // }
// // export default App;

// //==== link 
// //In React Router, we use the Link component to navigate between pages without reloading the entire document.
// // Why not use the HTML <a> tag?

// // Normally, in HTML, we use:

// // <a href="/about">About</a>

// // However, clicking a normal anchor link generally causes the browser to request a new document, which can reload the React application.

// // React Router's Link handles client-side navigation instead.

// function App(){
//   return (
//     <>
//     <Navbar/>
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/about" element={<About />} />
//       <Route path="/contact" element={<Contact />} />
//       <Route path="*" element={<NotFound/>}/>
//       <Route path="/github" element={<Github/>} loader={githubInfoLoader}/>
//     </Routes>
//     </>
//   )
// }
// export default App;

// //BrowserRouter      Provides routing context
// //Routes             Matches the current URL
// //Route              Defines a URL and its element
// //Link               Navigates to another URL

//Nested Routes 
///dashboard
// /dashboard/profile
// /dashboard/settings
// /dashboard/orders

// /dashboard
// is the parent route.

// And:
// /dashboard/profile
// /dashboard/settings
// /dashboard/orders
// are child routes.

// That's called nested routing.

// <Route path="/dashboard" element={<Dashboard />}>//Parent route
  
//   <Route path="profile" element={<Profile />} />//child route

//   <Route path="settings" element={<Settings />} />//child route

// </Route>

import react from "react";
import { Outlet } from "react-router-dom";
import Header from "./Pages/Header";
import Footer from "./Pages/Footer";

function App() {
  return (
    <>
      <Header />
      <Outlet />
     <Footer/>
    </>
  );
}

export default App;