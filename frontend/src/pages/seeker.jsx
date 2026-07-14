import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Seeker() {

    const navigate = useNavigate();

    useEffect(() => {

        const role = localStorage.getItem("role");

        if (role !== "seeker") {
            navigate("/login");
        }

    }, []);

    const logout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (
        <>
            <h1>Seeker Dashboard</h1>

            <button
                onClick={() => navigate("/searchblood")}
            >
                Search Blood
            </button>

            <br /><br />

            <button
    onClick={() => navigate("/myrequests")}
>
    My Requests
</button>

<br /><br />



            <button
                onClick={() => navigate("/requestblood")}
            >
                Request Blood
            </button>

            <br /><br />

            <button
    className="btn btn-info"
    onClick={() => navigate("/profile")}
>
    View Profile
</button>

 <br /><br />

            <button onClick={logout}>
                Logout
            </button>
        </>
    );
}

export default Seeker;