import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Parents from "./pages/Parents";
import Babies from "./pages/Babies";
import Medical from "./pages/Medical";
import ProtectedRoute from "./components/ProtectedRoute";
import Reports from "./pages/Reports";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/parents"
                    element={
                        <ProtectedRoute>
                            <Parents />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/babies"
                    element={
                        <ProtectedRoute>
                            <Babies />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/medical"
                    element={
                        <ProtectedRoute>
                            <Medical />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/reports"
                    element={
                        <ProtectedRoute>
                            <Reports />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;