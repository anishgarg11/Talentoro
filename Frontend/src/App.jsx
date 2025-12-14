import { createBrowserRouter, RouterProvider } from "react-router";
import "./App.css";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import Home from "./components/Home";
import Jobs from "./components/Jobs";
import Browse from "./components/Browse";
import Profile from "./components/Profile";
import JobDescription from "./components/JobDescription";
import Companies from "./components/Admin/Companies/Companies";
import CreateCompany from "./components/Admin/Companies/CreateCompany";
import AdminJobs from "./components/Admin/Jobs/AdminJobs";
import CompanySetup from "./components/Admin/Companies/CompanySetup";
import Carrers from "./pages/Carrers";
import Press from "./pages/Press";
import Blogs from "./pages/Blogs";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PostJob from "./components/Admin/Jobs/PostJob";
import Applicants from "./components/Admin/Jobs/Applicants";
import ProtectedRoute from "./components/Admin/ProtectedRoute";
import Error from "./components/Error";

const appRouter = createBrowserRouter([
  // ------------------For Client Side Routing-------------------
  {
    path: "/",
    element: <Home />,
  },

  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/jobs",
    element: <Jobs />,
  },
  {
    path: "/description/:id",
    element: <JobDescription />,
  },
  {
    path: "/browse",
    element: <Browse />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },

  // Pages Routing
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/blogs",
    element: <Blogs />,
  },
  { path: "/press", element: <Press /> },
  { path: "/careers", element: <Carrers /> },
  {
    path: "/contact",
    element: <Contact />,
  },

  // ------------------For Admin Side Routing
  {
    path: "/admin/companies",
    element: <ProtectedRoute><Companies /></ProtectedRoute> ,
  },
  {
    path: "/admin/companies/createCompany",
    element: <ProtectedRoute><CreateCompany /></ProtectedRoute>,
  },
  {
    path: "/admin/companies/:id",
    element: <ProtectedRoute><CompanySetup /></ProtectedRoute>,
  },
  {
    path: "/admin/jobs",
    element: <ProtectedRoute><AdminJobs /></ProtectedRoute>,
  },
  {
    path: "/admin/jobs/postJob",
    element: <ProtectedRoute><PostJob /></ProtectedRoute>,
  },
  {
    path: "/admin/jobs/:id/applicants",
    element: <ProtectedRoute><Applicants /></ProtectedRoute>,
  },


  // ---------------------- 404 Page----------------------
  {
    path:"*",
    element:<Error/>
  }
]);

function App() {
  return (
    <>
      <RouterProvider router={appRouter} />
    </>
  );
}

export default App;
