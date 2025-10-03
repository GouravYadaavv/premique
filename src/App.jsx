import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import "./App.css";
// import Navbar from "./components/custom/Navbar";
// import { ThemeProvider } from "./components/provider/theme-provider";
// import Footer from "./components/custom/Footer";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Product from "./pages/Product";
import Checkout from "./pages/Checkout";
import AdminLogin from "./pages/AdminLogin";
import Error from "./pages/Error";
import Success from "./pages/Success";
import RootLayout from "./layouts/RootLayout";
import AdminLayout from "./layouts/AdminLayout";
// import { Heading1 } from "lucide-react";
import CreateProducts from "./components/custom/CreateProducts";
import AllProducts from "./components/custom/AllProducts";
import Orders from "./components/custom/Orders";
import Analytics from "./components/custom/Analytics";
import Settings from "./components/custom/Settings";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import MyOrders from "./pages/MyOrders";
import ScrollToTop from "./components/custom/ScrollToTop";
import { Toaster, toast } from "sonner";
import ProtectedRoute from "./components/custom/ProtectedRoute";
import VerifyPhoneNumber from "./components/custom/VerifyPhoneNumber";
import AddressForm from "./components/custom/AddressForm";
import PaymentOptions from "./components/custom/PaymentOptions";
import OrderSuccess from "./components/custom/OrderSuccess";
import Faqs from "./components/custom/Faq";
import About from "./components/custom/About";
import Giveaway from "./components/custom/Giveway";




function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <RootLayout children={<Home />} />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/giveaway",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <RootLayout children={<Giveaway />} />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/signup",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <RootLayout children={<Signup />} />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/login",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <RootLayout children={<Login />} />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/product/:productId",
      element: (
        <>
          <ScrollToTop />
          <RootLayout children={<Product />} />
        </>
      ),
    },
    {
      path: "/checkout",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <RootLayout children={<Checkout />} />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/verification",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <RootLayout children={<VerifyPhoneNumber />} />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/address",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <RootLayout children={<AddressForm />} />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/payment",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <RootLayout children={<PaymentOptions />} />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/order-success",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <RootLayout children={<OrderSuccess />} />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/orders",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <RootLayout children={<MyOrders />} />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/admin/login",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <RootLayout children={<AdminLogin />} />
          </ProtectedRoute>
        </>
      ),
    },

    {
      path: "/faq",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <RootLayout children={<Faqs />} />
          </ProtectedRoute>
        </>
      ),
    },

    {
      path: "/about",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <RootLayout children={<About />} />
          </ProtectedRoute>
        </>
      ),
    },

    {
      path: "/admin/dashboard",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <AdminLayout children={<CreateProducts />} />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/admin/dashboard/all-products",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <AdminLayout children={<AllProducts />} />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/admin/dashboard/orders",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <AdminLayout children={<Orders />} />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/admin/dashboard/analytics",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <AdminLayout children={<Analytics />} />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/admin/dashboard/settings",
      element: (
        <>
          <ProtectedRoute>
            <ScrollToTop />
            <AdminLayout children={<Settings />} />
          </ProtectedRoute>{" "}
        </>
      ),
    },
    {
      path: "/*",
      element: (
        <>
          <ScrollToTop />
          <Error />
        </>
      ),
    },
    {
      path: "/success",
      element: (
        <>
          <ScrollToTop />
          <Success />
        </>
      ),
    },
  ]);


  return (
    <>
      {/* <ThemeProvider defaultTheme="dark"> */}
      <Provider store={store}>
        <Toaster richColors position="top-right" />
        <RouterProvider router={router}></RouterProvider>
      </Provider>
      {/* </ThemeProvider> */}
    </>
  );
}

export default App;
