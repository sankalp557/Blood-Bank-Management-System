import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const logout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-danger">

            <div className="container">

                <Link
                    className="navbar-brand fw-bold"
                    to="/"
                >
                    🩸 Blood Bank
                </Link>

                <div className="collapse navbar-collapse">

                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                Home
                            </Link>
                        </li>

                        {
                            !role &&
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/login">
                                        Login
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/register">
                                        Register
                                    </Link>
                                </li>
                            </>
                        }

                        {
                            role === "admin" &&
                            <li className="nav-item">
                                <Link className="nav-link" to="/admin">
                                    Dashboard
                                </Link>
                            </li>
                        }

                        {
                            role === "donor" &&
                            <li className="nav-item">
                                <Link className="nav-link" to="/donor">
                                    Dashboard
                                </Link>
                            </li>
                        }

                        {
                            role === "seeker" &&
                            <li className="nav-item">
                                <Link className="nav-link" to="/seeker">
                                    Dashboard
                                </Link>
                            </li>
                        }

                        {
                            role &&
                            <li className="nav-item">
                                <button
                                    className="btn btn-light ms-3"
                                    onClick={logout}
                                >
                                    Logout
                                </button>
                            </li>
                        }

                    </ul>

                </div>

            </div>

        </nav>

    );
}

export default Navbar;