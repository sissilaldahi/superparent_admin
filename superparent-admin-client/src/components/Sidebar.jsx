import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";

function Sidebar() {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("isAdmin");
        navigate("/");
    };

    return (
        <div className="sidebar">
            <h2>SuperParent</h2>

            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/parents">Parents</NavLink>
            <NavLink to="/babies">Babies</NavLink>
            <NavLink to="/medical">Medical</NavLink>
            <NavLink to="/reports">Reports</NavLink>

            <button className="logout-btn" onClick={logout}>
                Logout
            </button>
        </div>
    );
}

export default Sidebar;