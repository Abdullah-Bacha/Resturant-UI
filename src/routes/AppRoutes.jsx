import { Routes, Route } from "react-router-dom";

import RestaurantDetail from "../pages/RestaurantDetail";
import MainLayout from "../layout/MainLayout";

import Home from "../pages/Home";
import HomeTest from "../pages/HomeTest";
// import Restaurants from "../pages/Restaurants";
// import Stores from "../pages/Stores";
// import Login from "../pages/Login";
// import NotFound from "../pages/NotFound";

function AppRoutes() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route
                    path="/home-test"
                    element={<HomeTest />}
                />
                <Route path="/restaurant/:id" element={<RestaurantDetail />} />

                {/* <Route
                    path="/home-test"
                    element={<Restaurants />}
                /> */}

                {/* <Route
                    path="/stores"
                    element={<Stores />}
                /> */}
            </Route>

            {/* <Route
                path="/login"
                element={<Login />}
            /> */}

            <Route
                path="*"
                element={<div>BACHA NOT FOUND </div>}
            />
        </Routes>
    );
}

export default AppRoutes;