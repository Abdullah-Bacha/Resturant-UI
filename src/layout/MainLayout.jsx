import { Outlet } from "react-router-dom";

import CombinedNavbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";


function MainLayout() {
    return (
        <div className="bg-[#0A0C17] min-h-screen text-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <CombinedNavbar />

            <main>
                <Outlet />
            </main>
<Footer />
            </div>
        </div>
    );
}

export default MainLayout;