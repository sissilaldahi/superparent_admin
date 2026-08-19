import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import API from "../services/api";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    Legend,
} from "recharts";

function Reports() {
    const [data, setData] = useState(null);

    useEffect(() => {
        API.get("/reports").then((res) => setData(res.data));
    }, []);

    const reportChartData = data
        ? [
            { name: "AI Chats", value: data.chatbotMessages },
            { name: "Symptoms", value: data.symptomChecks },
            { name: "Logs", value: data.activityLogs },
            { name: "Insights", value: data.insightReports },
            { name: "Nutrition", value: data.nutritionReports },
        ].filter(item => item.value > 0)
        : [];

    const COLORS = [
        "#2563eb", // blue
        "#f59e0b", // orange
        "#10b981", // green
        "#8b5cf6", // purple
        "#ef4444", // red
    ];

   

    return (
        <div className="admin-layout">
            <Sidebar />

            <main className="content">
                <Navbar />
                <h1>Reports & Analytics</h1>

                {!data ? (
                    <p>Loading...</p>
                ) : (
                    <div className="cards">
                        <div className="card">AI Chats <h2>{data.chatbotMessages}</h2></div>
                        <div className="card">Symptom Checks <h2>{data.symptomChecks}</h2></div>
                        <div className="card">Activity Logs <h2>{data.activityLogs}</h2></div>
                        <div className="card">Insight Reports <h2>{data.insightReports}</h2></div>
                        <div className="card">Nutrition Reports <h2>{data.nutritionReports}</h2></div>
                    </div>
                )}

                {data && (
                    <div className="charts-row">
                        <div className="chart-card">
                            <h3>AI Feature Usage</h3>
                            <p className="chart-subtitle">
                                Usage statistics of AI-powered features.
                            </p>
                            <ResponsiveContainer width="100%" height={280}>
                                <BarChart data={reportChartData}>
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="chart-card">
                            <h3>Reports Distribution</h3>
                            <p className="chart-subtitle">
                                Distribution of generated reports.
                            </p>
                            <ResponsiveContainer width="100%" height={280}>
                                <PieChart>
                                    <Pie
                                        data={reportChartData}
                                        dataKey="value"
                                        nameKey="name"
                                        outerRadius={90}
                                        label={({ name, value }) => `${name}: ${value}`}
                                    >
                                        {reportChartData.map((entry, index) => (
                                            <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>

                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default Reports;