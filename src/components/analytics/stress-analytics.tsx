"use client";

import {
    LineChart,
    Line,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    CartesianGrid,
} from "recharts";

const data = [
    { day: "Mon", stress: 4 },
    { day: "Tue", stress: 6 },
    { day: "Wed", stress: 5 },
    { day: "Thu", stress: 8 },
    { day: "Fri", stress: 7 },
    { day: "Sat", stress: 3 },
    { day: "Sun", stress: 2 },
];

export default function StressAnalytics() {
    return (
        <section className="px-6 pb-24">
            <div className="max-w-6xl mx-auto">
                <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8">

                    <div className="mb-10">
                        <h2 className="text-4xl font-bold text-white">
                            Stress Analytics
                        </h2>

                        <p className="mt-3 text-gray-400 max-w-2xl">
                            Visualize emotional stress patterns throughout the week
                            and identify burnout trends before they escalate.
                        </p>
                    </div>

                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data}>
                                <CartesianGrid stroke="rgba(255,255,255,0.08)" />

                                <XAxis
                                    dataKey="day"
                                    stroke="#94a3b8"
                                />

                                <YAxis stroke="#94a3b8" />

                                <Tooltip
                                    contentStyle={{
                                        background: "#07111f",
                                        border: "1px solid rgba(255,255,255,0.1)",
                                        borderRadius: "16px",
                                        color: "white",
                                    }}
                                />

                                <Line
                                    type="monotone"
                                    dataKey="stress"
                                    stroke="#22d3ee"
                                    strokeWidth={4}
                                    dot={{
                                        r: 6,
                                        fill: "#22d3ee",
                                    }}
                                    activeDot={{
                                        r: 8,
                                    }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Insight Cards */}
                    <div className="grid md:grid-cols-3 gap-5 mt-10">

                        <div className="rounded-2xl border border-white/10 bg-cyan-400/5 p-6">
                            <h3 className="text-cyan-300 text-lg font-semibold">
                                Peak Stress Day
                            </h3>

                            <p className="mt-3 text-3xl font-bold text-white">
                                Thursday
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-purple-400/5 p-6">
                            <h3 className="text-purple-300 text-lg font-semibold">
                                Recovery Trend
                            </h3>

                            <p className="mt-3 text-3xl font-bold text-white">
                                Improving
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-green-400/5 p-6">
                            <h3 className="text-green-300 text-lg font-semibold">
                                Wellness Score
                            </h3>

                            <p className="mt-3 text-3xl font-bold text-white">
                                82%
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}