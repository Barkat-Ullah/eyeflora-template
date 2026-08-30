"use client";

import Footer from "../components/shared/Footer";
import Navbar from "../components/shared/Navbar";

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="w-full max-w-full overflow-x-hidden relative flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 w-full max-w-full overflow-x-hidden">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;