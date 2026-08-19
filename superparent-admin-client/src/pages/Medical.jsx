import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Medical() {
    const [data, setData] = useState(null);

    useEffect(() => {
        API.get("/medical").then((res) => setData(res.data));
    }, []);

    return (
        <div className="admin-layout">
            <Sidebar />
            <main className="content">
                <Navbar />
                <h1>Medical Center</h1>

                {!data ? (
                    <p>Loading...</p>
                ) : (
                    <div className="cards">
                        <div className="card">
                            Vaccines
                            <h2>{data.vaccines}</h2>
                        </div>

                        <div className="card">
                            Medicines
                            <h2>{data.medicines}</h2>
                        </div>

                        <div className="card">
                            Doctor Visits
                            <h2>{data.doctorVisits}</h2>
                        </div>

                        <div className="card">
                            Conditions
                            <h2>{data.healthConditions}</h2>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default Medical;