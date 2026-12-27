
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/authSlice";
import Navbar from "../components/Navbar";
import "./Auth.css";

function Profile() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const user = useSelector((state) => state.auth.user);
    const token = useSelector((state) => state.auth.token);

    useEffect(() => {
        if (!token) {
            navigate("/");
        }
    }, [token, navigate]);

    function handleLogout() {
        localStorage.removeItem("user");
        localStorage.removeItem("token");

        dispatch(logout());
        navigate("/");
    }

    if (!token || !user) {
        return null;
    }

    return (
        <>
            <Navbar />

            <div className="page-container">
                <div className="profile-container">
                    <h1>Profile</h1>

                    <p>Full Name : {user.fullName}</p>
                    <p>Email : {user.email}</p>
                    <p>Password : {user.password}</p>

                    <button onClick={handleLogout}>Logout</button>
                </div>
            </div>
        </>
    );
}

export default Profile;
