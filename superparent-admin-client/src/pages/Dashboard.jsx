import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import Navbar from "../components/Navbar";
import {
    BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

function Dashboard() {
    const [data, setData] = useState(null);

    useEffect(() => {
        API.get("/dashboard")
            .then((res) => setData(res.data))
            .catch((err) => console.log(err));
    }, []);

    if (!data) {
        return (
            <div className="admin-layout">
                <Sidebar />
                <main className="content">
                    <Navbar />
                    <h1>Dashboard Overview</h1>
                    <p>Loading...</p>
                </main>
            </div>
        );
    }

    const barData = [
        { name: "Parents", value: data.totalParents },
        { name: "Babies", value: data.totalBabies },
        { name: "Vaccines", value: data.totalVaccines },
        { name: "Medicines", value: data.totalMedicines },
        { name: "Reminders", value: data.totalReminders },
    ];

    const pieData = [
        { name: "Vaccines", value: data.totalVaccines },
        { name: "Medicines", value: data.totalMedicines },
        { name: "Reminders", value: data.totalReminders },
    ];

    const COLORS = ["#2563eb", "#10b981", "#f97316"];

    return (
        <div className="admin-layout">
            <Sidebar />
            <main className="content">
                <Navbar />
                <h1>Dashboard Overview</h1>

                <div className="cards">
                    <div className="card">Parents <h2>{data.totalParents}</h2></div>
                    <div className="card">Babies <h2>{data.totalBabies}</h2></div>
                    <div className="card">Vaccines <h2>{data.totalVaccines}</h2></div>
                    <div className="card">Medicines <h2>{data.totalMedicines}</h2></div>
                    <div className="card">Reminders <h2>{data.totalReminders}</h2></div>
                </div>

                <div className="charts-row">
                    <div className="chart-card">
                        <h3>System Overview</h3>
                        <p className="chart-subtitle">
                            Current records stored in the system.
                        </p>
                        <ResponsiveContainer width="100%" height={260}>
                            <BarChart data={barData}>
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="value" fill="#2563eb" radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="chart-card">
                        <h3>Medical Distribution</h3>
                        <p className="chart-subtitle">
                            Comparison of medical-related records.
                        </p>

                        <ResponsiveContainer width="100%" height={260}>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    dataKey="value"
                                    nameKey="name"
                                    outerRadius={90}
                                    label={({ name, value }) => `${name}: ${value}`}
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell
                                            key={index}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Dashboard;