import { useEffect, useState } from "react";
import axios from "axios";

function MyRequests() {

    const [requests, setRequests] = useState([]);

    useEffect(() => {

        const getRequests = async () => {

            const seeker =
                localStorage.getItem("name");

            const res = await axios.get(
                `http://localhost:5000/myrequests/${seeker}`
            );

            setRequests(res.data);
        };

        getRequests();

    }, []);

    return (
        <>
            <h1>My Requests</h1>

            {
                requests.map((request) => (

                    <div key={request._id}>

                        <h3>
                            {request.bloodGroup}
                        </h3>

                        <p>
                            {request.units} Units
                        </p>

                        <p>
                            {request.city}
                        </p>

                        <p>
                            Status:
                            {request.status}
                        </p>

                        <hr />

                    </div>

                ))
            }
        </>
    );
}

export default MyRequests;