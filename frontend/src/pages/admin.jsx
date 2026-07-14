import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Admin() {

    const [data, setData] = useState({});
    const [inventory, setInventory] = useState({});
    const navigate = useNavigate();

    const logout = () => {
    localStorage.clear();
    navigate("/login");
};

    useEffect(() => {

         const role = localStorage.getItem("role");

    if (role !== "admin") {
        navigate("/login");
        return;
    }

        const getData = async () => {

            const res = await axios.get(
    "http://localhost:5000/admin",
    {
        headers: {
            authorization:
                localStorage.getItem("token")
        }
    }
);

            setData(res.data);
             const stock = await axios.get(
        "http://localhost:5000/inventory"
    );
    console.log("INVENTORY DATA =", stock.data);

    setInventory(stock.data);
        };

        getData();

    }, []);

    console.log("INVENTORY STATE =", inventory);

    return (
    <div className="container mt-4">

        <h1 className="mb-4">
            Admin Dashboard
        </h1>

        <div className="row">

            <div className="col-md-4">
                <div className="card p-3">
                    <h3>{data.totalUsers}</h3>
                    <p>Total Users</p>
                </div>
            </div>

            <div className="col-md-4">
                <div className="card p-3">
                    <h3>{data.totalDonors}</h3>
                    <p>Total Donors</p>
                </div>
            </div>

            <div className="col-md-4">
                <div className="card p-3">
                    <h3>{data.totalBlood}</h3>
                    <p>Total Blood Records</p>
                </div>
            </div>

        </div>

        <hr />

<h2>Request Statistics</h2>

<div className="row mb-4">

    <div className="col-md-4">
        <div className="card p-3 bg-warning">
            <h3>{data.pendingRequests}</h3>
            <p>Pending Requests</p>
        </div>
    </div>

    <div className="col-md-4">
        <div className="card p-3 bg-success text-white">
            <h3>{data.approvedRequests}</h3>
            <p>Approved Requests</p>
        </div>
    </div>

    <div className="col-md-4">
        <div className="card p-3 bg-danger text-white">
            <h3>{data.rejectedRequests}</h3>
            <p>Rejected Requests</p>
        </div>
    </div>

</div>

        <hr />

        <h2>Blood Inventory</h2>

        {
            Object.entries(inventory).map(
                ([group, units]) => (

                    <div key={group}>
                        <h4>
                            {group} : {units} Units
                        </h4>
                    </div>

                )
            )
        }

        <br />

        <button
            className="btn btn-primary me-2"
            onClick={() => navigate("/users")}
        >
            View Users
        </button>

        <button
            className="btn btn-success me-2"
            onClick={() => navigate("/requests")}
        >
            View Requests
        </button>

        <button
            className="btn btn-warning me-2"
            onClick={() => navigate("/bloodrecords")}
        >
            Blood Records
        </button>

        <button
            className="btn btn-danger"
            onClick={logout}
        >
            Logout
        </button>

    </div>
);}
export default Admin;