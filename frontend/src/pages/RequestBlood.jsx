import { useState } from "react";
import axios from "axios";

function RequestBlood() {

    const [bloodGroup, setBloodGroup] = useState("");
    const [units, setUnits] = useState("");
    const [city, setCity] = useState("");

    const seeker =
        localStorage.getItem("name");
const handleSubmit = async () => {

    console.log("Request Button Clicked");

    try {

        const res = await axios.post(
            "http://localhost:5000/requestblood",
            {
                seeker,
                bloodGroup,
                units,
                city
            }
        );

        console.log(res.data);

        alert(res.data.message);

    } catch (error) {

    console.log("FULL ERROR:", error);

    if (error.response) {
        console.log("SERVER RESPONSE:", error.response.data);
        alert(JSON.stringify(error.response.data));
    } else {
        alert(error.message);
    }
}
};

    return (
        <>
            <h1>Request Blood</h1>

            <input
                placeholder="Blood Group"
                onChange={(e)=>
                    setBloodGroup(e.target.value)
                }
            />

            <br /><br />

            <input
                placeholder="Units"
                onChange={(e)=>
                    setUnits(e.target.value)
                }
            />

            <br /><br />

            <input
                placeholder="City"
                onChange={(e)=>
                    setCity(e.target.value)
                }
            />

            <br /><br />

            <button onClick={handleSubmit}>
                Request Blood
            </button>
        </>
    );
}

export default RequestBlood;