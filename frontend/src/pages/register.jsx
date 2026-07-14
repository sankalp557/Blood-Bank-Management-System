import { useState } from "react";
import axios from "axios";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");
    const [bloodGroup, setBloodGroup] = useState("");
    const [city, setCity] = useState("");

    const handleSubmit = async () => {

        try {

            const res = await axios.post(
                "http://localhost:5000/register",
                {
                    name,
                    email,
                    password,
                    role,
                    bloodGroup,
                    city
                }
            );

            alert(res.data.message);

        } catch (error) {

            console.log(error);
            alert("Something went wrong");

        }
    };

    return (
        <>
            <h1>Register</h1>

            <input
                placeholder="Name"
                onChange={(e) => setName(e.target.value)}
            />

            <br /><br />

            <input
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
            />

            <br /><br />

            <input
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <br /><br />

            <select onChange={(e) => setRole(e.target.value)}>
                <option value="">Select Role</option>
                <option value="donor">Donor</option>
                <option value="seeker">Seeker</option>
            </select>

            <br /><br />

            <select onChange={(e) => setBloodGroup(e.target.value)}>
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
            </select>

            <br /><br />

            <input
                placeholder="City"
                onChange={(e) => setCity(e.target.value)}
            />

            <br /><br />

            <button onClick={handleSubmit}>
                Register
            </button>
        </>
    );
}

export default Register;