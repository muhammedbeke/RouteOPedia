import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home.jsx";
import Contact from "../pages/Contact.jsx";
import NotFound from "../pages/NotFound.jsx";
import ProductDetail from "../pages/product/ProductDetail.jsx";
import ProductLayout from "../layouts/ProductLayout.jsx";
import AllProduct from "../pages/product/productCategory/AllProduct.jsx";
import Books from "../pages/product/productCategory/Books.jsx";
import Electronics from "../pages/product/productCategory/Electronics.jsx";
import Clothing from "../pages/product/productCategory/Clothing.jsx";
import AdminPortal from "../pages/admin/AdminPortal.jsx";
import CustomerPortal from "../pages/customer/CustomerPortal.jsx";
import Login from "../pages/auth/Login.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import RoleBasedRoute from "./RoleBasedRoute.jsx";
function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
      <Route
        path="/admin"
        element={
          <RoleBasedRoute allowedRoles={["admin"]}>
            <AdminPortal />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/customer"
        element={
          <RoleBasedRoute allowedRoles={["customer"]}>
            <CustomerPortal />
          </RoleBasedRoute>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/products" element={<ProductLayout />}>
        <Route index element={<AllProduct />} />
        <Route path="books" element={<Books />} />
        <Route path="electronics" element={<Electronics />} />
        <Route path="clothings" element={<Clothing />} />
      </Route>
      <Route
        path="/products/item/:id"
        element={
          <ProtectedRoute>
            <ProductDetail />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRouter;
