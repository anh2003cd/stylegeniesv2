// src/App.tsx
import { Routes, Route } from "react-router-dom";
import TryOn from "./pages/TryOn";
import SkinTone from "./pages/SkinTone";
import Affiliate from "./pages/Affiliate";
import Admin from "./pages/Admin";
import RegisterPage from "./pages/RegisterPage";
import AdminHome from "./pages/AdminHome";
import StaffHome from "./pages/StaffHome";
import UserHome from "./pages/UserHome";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import MainLayout from "./pages/HomePage/layout/MainLayout.tsx";
import ManagerAccount from "./pages/ManagerAccount.tsx";
import ManagerProductItem from "./pages/ManagerProductItem.tsx";
import AddProductItem from "./pages/AddProductItem.tsx";
import EditProductItem from "./pages/EditProductItem.tsx";
import ApiKeyUpdate from "./pages/ApiKeyUpdate.tsx";
import PaymentSuccess from "./pages/HomePage/sections/ProductShowcaseSection/PaymentSuccess";
import PaymentCancel from "./pages/HomePage/sections/ProductShowcaseSection/PaymentCancel";
export default function App() {
    return (
        <Routes>
            {/* Các trang có Navbar */}
            <Route element={<MainLayout />}>
                <Route path="/tryon" element={<TryOn />} />
                <Route path="/skin" element={<SkinTone />} />
                <Route path="/affiliate" element={<Affiliate />} />
                <Route path="/user-home" element={<UserHome />} />
                <Route path="/staff-home" element={<StaffHome />} />
                <Route path="/admin-home" element={<AdminHome />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/manager-account" element={<ManagerAccount />} />
                <Route path="/manager-products" element={<ManagerProductItem />} />
                <Route path="/manager-products/add" element={<AddProductItem />} />
                <Route path="/manager-products/:id/edit" element={<EditProductItem />} />
                <Route path="/admin/apikey" element={<ApiKeyUpdate />} />
            </Route>

            {/* Trang chính */}
            <Route path="/" element={<HomePage />} />

            {/* ✅ Thêm 2 route thanh toán ở đây */}
            <Route path="/payment/success" element={<PaymentSuccess />} />
            <Route path="/payment/cancel" element={<PaymentCancel />} />
        </Routes>
    );
}
