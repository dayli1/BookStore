import { Outlet } from "react-router-dom";
import Header from "./Header/Header";
import Footer from "./Footer/Footer";

function MainLayout(){
    return(
        <div className="page">
            <Header/>
            <main className="main-content">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default MainLayout
