import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function EditUser() {

    const { id } = useParams();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [bloodGroup, setBloodGroup] =
        useState("");
    const [city, setCity] = useState("");

    useEffect(() => {

        const getUser = async () => {

            const res = await axios.get(
                `http://localhost:5000/user/${id}`
            );

            setName(res.data.name);
            setEmail(res.data.email);
            setBloodGroup(
                res.data.bloodGroup
            );
            setCity(res.data.city);
        };

        getUser();

    }, []);

    const updateUser = async () => {

        const res = await axios.put(
            `http://localhost:5000/user/${id}`,
            {
                name,
                email,
                bloodGroup,
                city
            }
        );

        alert(res.data.message);
    };

    return (
        <>
            <h1>Edit User</h1>

            <input
                value={name}
                onChange={(e)=>
                    setName(e.target.value)
                }
            />

            <br /><br />

            <input
                value={email}
                onChange={(e)=>
                    setEmail(e.target.value)
                }
            />

            <br /><br />

            <input
                value={bloodGroup}
                onChange={(e)=>
                    setBloodGroup(
                        e.target.value
                    )
                }
            />

            <br /><br />

            <input
                value={city}
                onChange={(e)=>
                    setCity(e.target.value)
                }
            />

            <br /><br />

            <button
                onClick={updateUser}
            >
                Update User
            </button>
        </>
    );
}

export default EditUser;