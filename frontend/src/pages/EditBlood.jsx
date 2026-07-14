import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function EditBlood() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [bloodGroup, setBloodGroup] = useState("");
    const [units, setUnits] = useState("");
    const [donor, setDonor] = useState("");
    const [city, setCity] = useState("");

    useEffect(() => {

    const getBlood = async () => {

        try {

            console.log("ID =", id);

            const res = await axios.get(
                `http://localhost:5000/blood/${id}`
            );

            console.log("DATA =", res.data);

            setBloodGroup(res.data.bloodGroup);
            setUnits(res.data.units);
            setDonor(res.data.donor);
            setCity(res.data.city);

        } catch (error) {

            console.log("ERROR =", error);

        }
    };

    getBlood();

}, [id]);


    const updateBlood = async () => {

        const res = await axios.put(
            `http://localhost:5000/blood/${id}`,
            {
                bloodGroup,
                units,
                donor,
                city
            }
        );

        alert(res.data.message);

        navigate("/bloodrecords");
    };

    return (
        <>
            <h1>Edit Blood Record</h1>

            <input
                value={bloodGroup}
                onChange={(e)=>setBloodGroup(e.target.value)}
            />

            <br /><br />

            <input
                value={units}
                onChange={(e)=>setUnits(e.target.value)}
            />

            <br /><br />

            <input
                value={donor}
                onChange={(e)=>setDonor(e.target.value)}
            />

            <br /><br />

            <input
                value={city}
                onChange={(e)=>setCity(e.target.value)}
            />

            <br /><br />

            <button onClick={updateBlood}>
                Update
            </button>
        </>
    );
}

export default EditBlood;