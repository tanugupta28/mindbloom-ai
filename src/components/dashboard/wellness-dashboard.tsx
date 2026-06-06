"use client";

import {
    Brain,
    Flame,
    HeartPulse,
    TimerReset,
} from "lucide-react";

const dashboardData = [
    {
        title: "Mood Score",
        value: "8.4/10",
        icon: Brain,
        description: "Emotionally balanced this week.",
    },
    {
        title: "Focus Sessions",
        value: "24",
        icon: TimerReset,
        description: "Strong productivity consistency.",
    },
    {
        title: "Stress Level",
        value: "Moderate",
        icon: HeartPulse,
        description: "Monitor recovery and sleep.",
    },
    {
        title: "Daily Streak",
        value: "12 Days",
        icon: Flame,
        description: "Excellent wellness consistency.",
    },
];

export default function WellnessDashboard() {
    return (
        <section className="px-6 py-24">
            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="mb-14">
                    <h2 className="text-5xl font-bold text-white">
                        Wellness Dashboard
                    </h2>

                    <p className="mt-4 text-xl text-gray-400 max-w-3xl">
                        Monitor emotional wellness, focus performance,
                        burnout indicators, and mental recovery patterns.
                    </p>
                </div>

                {/* Dashboard Grid */}
                <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

                    {dashboardData.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={index}
                                className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-2xl p-7 hover:scale-[1.02] transition duration-300"
                            >

                                <div className="w-16 h-16 rounded-3xl bg-cyan-400/10 flex items-center justify-center">
                                    <Icon className="w-8 h-8 text-cyan-300" />
                                </div>

                                <h3 className="mt-6 text-gray-400 text-lg">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-4xl font-bold text-white">
                                    {item.value}
                                </p>

                                <p className="mt-4 text-gray-400 leading-relaxed">
                                    {item.description}
                                </p>

                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}