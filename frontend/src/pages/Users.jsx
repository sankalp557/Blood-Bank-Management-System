import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Users() {
      const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [bloodGroup, setBloodGroup] = useState("");

    useEffect(() => {

        const getUsers = async () => {

            const res = await axios.get(
    "http://localhost:5000/users"
);

console.log("USERS DATA:", res.data);

setUsers(res.data || []);
        };

        getUsers();

    }, []);

    const deleteUser = async (id) => {

    const res = await axios.delete(
        `http://localhost:5000/user/${id}`
    );

    alert(res.data.message);

    window.location.reload();
};

const searchBloodGroup = async () => {

    const res = await axios.get(
        `http://localhost:5000/users/blood/${bloodGroup}`
    );

    setUsers(res.data);
};

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-4">

    <h2>Users Management</h2>

</div>
            <input
    placeholder="Enter Blood Group"
    onChange={(e) =>
        setBloodGroup(e.target.value)
    }
/>

<button
    onClick={searchBloodGroup}
>
    Search
</button>
<button
    onClick={() =>
        window.location.reload()
    }
>
    Show All Users
</button>

<br /><br />

           <table className="table table-bordered table-hover table-striped">

    <thead className="table-danger">

        <tr>

            <th>Name</th>
            <th>Email</th>
            <th>Blood Group</th>
            <th>City</th>
            <th>Role</th>
            <th>Actions</th>

        </tr>

    </thead>

    <tbody>

        {
            users.map((user) => (

                <tr key={user._id}>

                    <td>{user.name}</td>

                    <td>{user.email}</td>

                    <td>{user.bloodGroup}</td>

                    <td>{user.city}</td>

                    <td>{user.role}</td>

                    <td>

                        <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() =>
                                navigate(`/edituser/${user._id}`)
                            }
                        >
                            Edit
                        </button>

                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                                deleteUser(user._id)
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
        </>
    );
}

export default Users;