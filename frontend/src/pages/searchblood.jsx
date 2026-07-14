import { useState } from "react";
import axios from "axios";

function SearchBlood() {

    const [group, setGroup] = useState("");
    const [bloods, setBloods] = useState([]);

    const handleSearch = async () => {

        const res = await axios.get(
            `http://localhost:5000/search/${group}`
        );

        setBloods(res.data);
    };

    return (
        <>
            <h1>Search Blood</h1>

            <input
                placeholder="Blood Group"
                onChange={(e)=>setGroup(e.target.value)}
            />

            <button onClick={handleSearch}>
                Search
            </button>

            <hr />

            {
                bloods.map((blood,index)=>(
                    <div key={index}>
                        <h3>{blood.bloodGroup}</h3>
                        <p>Units: {blood.units}</p>
                        <p>Donor: {blood.donor}</p>
                        <p>City: {blood.city}</p>
                        <hr />
                    </div>
                ))
            }
        </>
    );
}

export default SearchBlood;