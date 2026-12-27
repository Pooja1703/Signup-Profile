
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signup } from "../redux/authSlice";
import Navbar from "../components/Navbar";
import "./Auth.css";

function Signup() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const token = useSelector((state) => state.auth.token);

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        if (token) {
            navigate("/profile");
        }
    }, [token, navigate]);

    function handleSignup(e) {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!fullName || !email || !password || !confirmPassword) {
            setError("Error: All the fields are mandatory");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        const user = {
            fullName,
            email,
            password
        };

        const accessToken = crypto.randomUUID();

        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", accessToken);

        dispatch(signup({
            user,
            token: accessToken
        }));

        setSuccess("Successfully Signed Up!");

        navigate("/profile");
    }

    return (
        <>
            <Navbar />

            <div className="page-container">
                <div className="form-container">
                    <h1>Signup</h1>

                    <form onSubmit={handleSignup}>
                        <input
                            type="text"
                            placeholder="Full Name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                        />

                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <input
                            type="password"
                            placeholder="Confirm Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />

                        {error && <p className="error">{error}</p>}
                        {success && <p className="success">{success}</p>}

                        <button type="submit">Signup</button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default Signup;
