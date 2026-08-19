import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Parents() {
    const [parents, setParents] = useState([]);

    useEffect(() => {
        API.get("/parents").then((res) => setParents(res.data));
    }, []);

    return (
        <div className="admin-layout">
            <Sidebar />
            <main className="content">
                <Navbar />
                <h1>Parents</h1>

                <table className="admin-table">
                    <thead>
                        <tr>
                            {parents[0] &&
                                Object.keys(parents[0]).map((key) => <th key={key}>{key}</th>)}
                        </tr>
                    </thead>

                    <tbody>
                        {parents.map((parent, index) => (
                            <tr key={index}>
                                {Object.values(parent).map((value, i) => (
                                    <td key={i}>{String(value)}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </main>
        </div>
    );
}

export default Parents;