import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function Donor() {

    const navigate = useNavigate();
     const [availability, setAvailability] =
        useState("Available");

const logout = () => {
    localStorage.clear();
    navigate("/login");
};

const updateAvailability = async (status) => {

    const userId =
        localStorage.getItem("id");

    const res = await axios.put(
        `http://localhost:5000/availability/${userId}`,
        {
            availability: status
        }
    );

    alert(res.data.message);

    setAvailability(status);

};

    return (
        <>
            <h1>Donor Dashboard</h1>

            <button
                onClick={() => navigate("/addblood")}
            >
                Add Blood
            </button>

            <br /><br />

          <button
    className="btn btn-info"
    onClick={() => navigate("/profile")}
>
    View Profile
</button>

<br /><br />

<h3>
    Status: {availability}
</h3>

<button
    onClick={() =>
        updateAvailability("Available")
    }
>
    Available
</button>

<button
    onClick={() =>
        updateAvailability("Unavailable")
    }
>
    Unavailable
</button>

<br /><br />

            

            <button onClick={logout}>
    Logout
</button>
        </>
    );
}

export default Donor;