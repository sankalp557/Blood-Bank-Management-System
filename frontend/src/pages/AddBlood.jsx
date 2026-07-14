import { useState } from "react";
import axios from "axios";

function AddBlood() {

    const [bloodGroup, setBloodGroup] = useState("");
    const [units, setUnits] = useState("");
    const [donor, setDonor] = useState("");
    const [city, setCity] = useState("");

    const handleSubmit = async () => {

        const res = await axios.post(
            "http://localhost:5000/addblood",
            {
                bloodGroup,
                units,
                donor,
                city
            }
        );

        alert(res.data.message);
    };

    return (
        <>
            <h1>Add Blood</h1>

            <input
                placeholder="Blood Group"
                onChange={(e)=>setBloodGroup(e.target.value)}
            />

            <br /><br />

            <input
                placeholder="Units"
                onChange={(e)=>setUnits(e.target.value)}
            />

            <br /><br />

            <input
                placeholder="Donor Name"
                onChange={(e)=>setDonor(e.target.value)}
            />

            <br /><br />

            <input
                placeholder="City"
                onChange={(e)=>setCity(e.target.value)}
            />

            <br /><br />

            <button onClick={handleSubmit}>
                Add Blood
            </button>
        </>
    );
}

export default AddBlood;