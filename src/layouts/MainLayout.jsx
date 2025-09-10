
import { Outlet } from "react-router-dom";
import Nav from "../components/Nav";
import SideBar from "../components/SideBar";

function MainLayout() {
    return (
        <div>
            <Nav />
            <div className="flex">
                <SideBar />
                <Outlet />
            </div>

        </div>
    );
}

export default MainLayout;
