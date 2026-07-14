import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {

    const [user, setUser] = useState({
    name: "",
    email: "",
    bloodGroup: "",
    city: "",
    role: "",
    availability: ""
});

    useEffect(() => {

        const getProfile = async () => {

            const id = localStorage.getItem("id");

            const res = await axios.get(
                `http://localhost:5000/profile/${id}`
            );

            setUser(res.data);

        };

        getProfile();

    }, []);

    const updateProfile = async () => {

    const id = localStorage.getItem("id");

    const res = await axios.put(
        `http://localhost:5000/user/${id}`,
        user
    );

    alert(res.data.message);

};

    return (

        <div className="container mt-4">

            <div className="card p-4">

                <h2 className="mb-4">
                    👤 My Profile
                </h2>

                <h5>Name</h5>

<input
    className="form-control"
    value={user.name}
    onChange={(e)=>
        setUser({
            ...user,
            name:e.target.value
        })
    }
/>

                <h5>Email</h5>
                <p>{user.email}</p>

                <h5>Blood Group</h5>
                <p>{user.bloodGroup}</p>

                <h5>City</h5>

<input
    className="form-control"
    value={user.city}
    onChange={(e)=>
        setUser({
            ...user,
            city:e.target.value
        })
    }
/>

                <h5>Role</h5>
                <p>{user.role}</p>

                {
    user.role === "donor" &&

    <>

    <br />



        <h5>Availability</h5>

        <select
            className="form-select"
            value={user.availability}
            onChange={(e)=>
                setUser({
                    ...user,
                    availability:e.target.value
                })
            }
        >

            <option>
                Available
            </option>

            <option>
                Unavailable
            </option>

        </select>

         <br />

        <button
    className="btn btn-success"
    onClick={updateProfile}
>
    Save Changes
</button>

    </>
}

            </div>

        </div>

    );
}

export default Profile;