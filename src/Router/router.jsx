import { createBrowserRouter } from "react-router";
import MainLayout from "../MainLayout/MainLayout";
import Home from "../Pages/Home";
import AllDoctors from "../Pages/AllDoctors";
import DoctorDetails from "../components/DoctorDetails";
import Appointment from "../Pages/Appointment";
import MyBookings from "../Pages/MyBookings";
import Blogs from "../Pages/Blogs";
import ErrorPage from "../Pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
        loader: () =>
          fetch("doctors.json")
            .then((res) => res.json())
            .catch((err) => console.log(err)),
      },
      {
        path: "alldoctors",
        element: <AllDoctors></AllDoctors>,
        loader: () =>
          fetch("doctors.json")
            .then((res) => res.json())
            .catch((err) => console.log(err)),
      },
      {
        path: "doctor/:id",
        element:<DoctorDetails></DoctorDetails>
      },
      {
        path: "appointment",
        element: <Appointment></Appointment>
      },
      {
        path: "my-bookings",
        element: <MyBookings></MyBookings>
      },
      {
        path: "blogs",
        element: <Blogs></Blogs>
      },
      {
        path: "*",
        element: <ErrorPage></ErrorPage>
      }
    ],
  },
]);

export default router;
