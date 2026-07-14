import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function BloodRecords() {
     const navigate = useNavigate();
     const [blood, setBlood] = useState([]);

    useEffect(() => {

        const getBlood = async () => {

            const res = await axios.get(
                "http://localhost:5000/blood"
            );

            setBlood(res.data);
        };

        getBlood();

    }, []);

    const deleteBlood = async (id) => {

    const res = await axios.delete(
        `http://localhost:5000/blood/${id}`
    );

    alert(res.data.message);

    window.location.reload();
};

    return (
        <div className="container mt-4">
           <div className="d-flex justify-content-between align-items-center mb-4">

    <h2>Blood Inventory</h2>

</div>

           <table className="table table-bordered table-hover table-striped">

    <thead className="table-danger">

        <tr>

            <th>Blood Group</th>
            <th>Units</th>
            <th>Donor</th>
            <th>City</th>
            <th>Actions</th>

        </tr>

    </thead>

    <tbody>

        {
            blood.map((item) => (

                <tr key={item._id}>

                    <td>{item.bloodGroup}</td>

                    <td>{item.units}</td>

                    <td>{item.donor}</td>

                    <td>{item.city}</td>

                    <td>

                        <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() =>
                                navigate(`/editblood/${item._id}`)
                            }
                        >
                            Edit
                        </button>

                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                                deleteBlood(item._id)
                            }
                        >
                            Delete
                        </button>

                    </td>

                </tr>

            ))
        }

    </tbody>

</table>

        </div>
    );
}

export default BloodRecords;