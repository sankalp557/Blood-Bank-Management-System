
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {

    const navigate = useNavigate();

   return (
    <div className="container mt-4">

        <div className="hero text-center">

            <h1 className="display-4">
                🩸 Blood Bank Management System
            </h1>

            <p className="lead">
                Donate Blood, Save Lives ❤️
            </p>

            <br />

            <button
                className="btn btn-light me-3"
                onClick={() => navigate("/login")}
            >
                Login
            </button>

            <button
                className="btn btn-warning"
                onClick={() => navigate("/register")}
            >
                Register
            </button>

        </div>

        <div className="row mt-5">

            <div className="col-md-4">

                <div className="card feature-card p-4 text-center">

                    <h3>🩸 Donate Blood</h3>

                    <p>
                        Help save lives by donating blood to patients in need.
                    </p>

                </div>

            </div>

            <div className="col-md-4">

                <div className="card feature-card p-4 text-center">

                    <h3>🔍 Find Blood</h3>

                    <p>
                        Search blood availability quickly and easily.
                    </p>

                </div>

            </div>

            <div className="col-md-4">

                <div className="card feature-card p-4 text-center">

                    <h3>🏥 Manage Requests</h3>

                    <p>
                        Manage donors, blood stock, and blood requests efficiently.
                    </p>

                </div>

            </div>

        </div>

        <div className="footer">

            <h5>Blood Bank Management System</h5>

            <p>
                Built using React, Node.js, Express.js & MongoDB
            </p>

            <p>
                © 2026 Sankalp Saudagar
            </p>

        </div>

    </div>
);
}

export default Home;