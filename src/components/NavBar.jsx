import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { FaUser, FaSignOutAlt, FaUserShield } from "react-icons/fa";
import "../css/Navbar.css"

function NavBar(){
    const { user, isAuthenticated, isAdmin, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">GoodWatch</Link>
            </div>
            <div className="navbar-links">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/favorites" className="nav-link">Favorites</Link>
                <Link to="/watchlist" className="nav-link">Watchlist</Link>
                {isAdmin() && (
                    <Link to="/admin" className="nav-link admin-link">
                        <FaUserShield /> Admin
                    </Link>
                )}
            </div>
            <div className="navbar-auth">
                {isAuthenticated() ? (
                    <div className="user-menu">
                        <span className="user-name">
                            <FaUser /> {user?.username}
                        </span>
                        <button onClick={handleLogout} className="logout-btn">
                            <FaSignOutAlt /> Logout
                        </button>
                    </div>
                ) : (
                    <div className="auth-buttons">
                        <Link to="/login" className="login-btn">Login</Link>
                        <Link to="/signup" className="signup-btn">Sign Up</Link>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default NavBar