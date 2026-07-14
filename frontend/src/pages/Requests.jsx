import { useEffect, useState } from "react";
import axios from "axios";

function Requests() {

    const [requests, setRequests] = useState([]);

    useEffect(() => {

        const getRequests = async () => {

            const res = await axios.get(
                "http://localhost:5000/requests"
            );

            setRequests(res.data);
        };

        getRequests();

    }, []);

    const approveRequest = async (id) => {

    const res = await axios.put(
        `http://localhost:5000/approve/${id}`
    );

    alert(res.data.message);

    window.location.reload();
};

const rejectRequest = async (id) => {

    const res = await axios.put(
        `http://localhost:5000/reject/${id}`
    );

    alert(res.data.message);

    window.location.reload();
};

    return (
        <div className="container mt-4">
          <div className="d-flex justify-content-between align-items-center mb-4">

    <h2>Blood Request Management</h2>

</div>

           <table className="table table-bordered table-hover table-striped">

    <thead className="table-danger">

        <tr>

            <th>Seeker</th>
            <th>Blood Group</th>
            <th>Units</th>
            <th>City</th>
            <th>Status</th>
            <th>Actions</th>

        </tr>

    </thead>

    <tbody>

        {
            requests.map((request) => (

                <tr key={request._id}>

                    <td>{request.seeker}</td>

                    <td>{request.bloodGroup}</td>

                    <td>{request.units}</td>

                    <td>{request.city}</td>

                    <td>

                        {
                            request.status === "Pending" &&

                            <span className="badge bg-warning text-dark">
                                Pending
                            </span>
                        }

                        {
                            request.status === "Approved" &&

                            <span className="badge bg-success">
                                Approved
                            </span>
                        }

                        {
                            request.status === "Rejected" &&

                            <span className="badge bg-danger">
                                Rejected
                            </span>
                        }

                    </td>

                    <td>

                        <button
                            className="btn btn-success btn-sm me-2"
                            onClick={() =>
                                approveRequest(request._id)
                            }
                        >
                            Approve
                        </button>

                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                                rejectRequest(request._id)
                            }
                        >
                            Reject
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

export default Requests;