import { lazy } from "react";
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";
import Bag from "./pages/Bag";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Product from "./pages/Product";
import Shop from "./pages/Shop";

const About = lazy(() => import("./pages/About"));
const Account = lazy(() => import("./pages/Account"));
const Admin = lazy(() => import("./pages/Admin"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Contact = lazy(() => import("./pages/Contact"));
const Outfit = lazy(() => import("./pages/Outfit"));
const Register = lazy(() => import("./pages/Register"));
const Search = lazy(() => import("./pages/Search"));
const SignIn = lazy(() => import("./pages/SignIn"));
const TrackOrder = lazy(() => import("./pages/TrackOrder"));

// A data router, because only that can animate from one page to the next (viewTransition).
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<MainLayout />}>
      <Route index element={<Home />} />
      <Route path="men" element={<Shop key="men" department="men" />} />
      <Route path="women" element={<Shop key="women" department="women" />} />
      <Route path="outfit" element={<Outfit />} />
      <Route path="search" element={<Search />} />
      <Route path="product/:slug" element={<Product />} />
      <Route path="bag" element={<Bag />} />
      <Route path="checkout" element={<Checkout />} />
      <Route path="track" element={<TrackOrder />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="sign-in" element={<SignIn />} />
      <Route path="register" element={<Register />} />
      <Route element={<ProtectedRoute />}>
        <Route path="account" element={<Account />} />
      </Route>
      <Route element={<ProtectedRoute admin />}>
        <Route path="admin" element={<Admin />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Route>,
  ),
);

export default function App() {
  return <RouterProvider router={router} />;
}
