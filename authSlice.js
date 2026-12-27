
import { createSlice } from "@reduxjs/toolkit";

const savedUser = JSON.parse(localStorage.getItem("user"));

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: savedUser || null,
        token: localStorage.getItem("token") || null
    },
    reducers: {
        signup: (state, action) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
        },
        logout: (state) => {
            state.user = null;
            state.token = null;
        }
    }
});

export const { signup, logout } = authSlice.actions;
export default authSlice.reducer;
