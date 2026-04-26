import { Route, Routes, Navigate } from "react-router-dom";
import { Login, CreatePitch, PitchResult, Dashboard, SignupPage } from "../../pages";
import { useAuth } from "../../contexts/AuthContext";

const AppRouter = () => {
    const { currentUser } = useAuth();

    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignupPage />} />

            <Route
                path="/"
                element={
                    currentUser ? <Dashboard /> : <Navigate to="/login" replace />
                } />

            <Route
                path="/create-pitch"
                element={
                    currentUser ? <CreatePitch /> : <Navigate to="/login" replace />
                } />

            <Route
                path="/pitch/:id"
                element={
                    currentUser ? <PitchResult /> : <Navigate to="/login" replace />
                } />
        </Routes>
    );
};

export default AppRouter;