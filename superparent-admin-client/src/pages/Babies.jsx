import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import Navbar from "../components/Navbar";
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
} from "recharts";

function Babies() {
    const [babies, setBabies] = useState([]);

    useEffect(() => {
        API.get("/babies").then((res) => setBabies(res.data));
    }, []);

    const careProfileData = Object.values(
        babies.reduce((acc, baby) => {
            const profile = baby.care_profile || "Unknown";
            acc[profile] = acc[profile] || { name: profile, value: 0 };
            acc[profile].value += 1;
            return acc;
        }, {})
    );

    const genderData = Object.values(
        babies.reduce((acc, baby) => {
            const gender = baby.gender || "Unknown";
            acc[gender] = acc[gender] || { name: gender, value: 0 };
            acc[gender].value += 1;
            return acc;
        }, {})
    );

    const COLORS = ["#2563eb", "#10b981", "#f97316", "#8b5cf6", "#ef4444"];

    return (
        <div className="admin-layout">
            <Sidebar />
            <main className="content">
                <Navbar />
                <h1>Babies</h1>
                <div className="charts-column">
                    <div className="chart-card">
                        <h3>Care Profile Distribution</h3>
                        <p className="chart-subtitle">
                            Shows the distribution of baby care profiles such as normal, trisomy, and special care.
                        </p>

                        <ResponsiveContainer width="100%" height={260}>
                            <PieChart>
                                <Pie
                                    data={careProfileData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="28%"
                                    cy="50%"
                                    outerRadius={80}
                                >
                                    {careProfileData.map((entry, index) => (
                                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>

                                <Tooltip />
                                <Legend
                                    layout="vertical"
                                    align="right"
                                    verticalAlign="middle"
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="chart-card">
                        <h3>Gender Distribution</h3>
                        <p className="chart-subtitle">
                            Shows the number of registered babies by gender.
                        </p>

                        <ResponsiveContainer width="70%" height={260}>
                            <BarChart
                                data={genderData}
                                margin={{
                                    top: 20,
                                    right: 60,
                                    left: 60,
                                    bottom: 20,
                                }}
                            >
                                
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar
                                    dataKey="value"
                                    radius={[8, 8, 0, 0]}
                                >
                                    {genderData.map((entry, index) => (
                                        <Cell
                                            key={index}
                                            fill={
                                                entry.name.toLowerCase() === "female"
                                                    ? "#EC4899"
                                                    : "#2563EB"
                                            }
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <table className="admin-table">
                    <thead>
                        <tr>
                            {babies[0] &&
                                Object.keys(babies[0]).map((key) => <th key={key}>{key}</th>)}
                        </tr>
                    </thead>

                    <tbody>
                        {babies.map((baby, index) => (
                            <tr key={index}>
                                {Object.values(baby).map((value, i) => (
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

export default Babies;