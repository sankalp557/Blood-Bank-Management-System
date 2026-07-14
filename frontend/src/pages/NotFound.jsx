import { useNavigate } from "react-router-dom";

function NotFound() {

    const navigate = useNavigate();

    return (

        <div className="container text-center mt-5">

            <h1
                className="display-1 text-danger"
            >
                404
            </h1>

            <h2>
                Page Not Found
            </h2>

            <p>
                The page you are looking for doesn't exist.
            </p>

            <button
                className="btn btn-danger"
                onClick={() => navigate("/")}
            >
                Go Home
            </button>

        </div>

    );

}

export default NotFound;