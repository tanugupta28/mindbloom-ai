"use client";

import { useMemo } from "react";
import { AlertTriangle, Brain, ShieldAlert } from "lucide-react";

const stressData = [7, 8, 6, 9, 8, 7, 9];

export default function BurnoutPredictor() {
    const averageStress = useMemo(() => {
        const total = stressData.reduce((a, b) => a + b, 0);

        return Math.round(total / stressData.length);
    }, []);

    const burnoutRisk =
        averageStress >= 8
            ? "High"
            : averageStress >= 5
                ? "Moderate"
                : "Low";

    const recommendation =
        burnoutRisk === "High"
            ? "Your stress levels are critically high. Prioritize rest, sleep, and shorter study sessions."
            : burnoutRisk === "Moderate"
                ? "You may be approaching burnout. Take mindful breaks during study hours."
                : "Your emotional wellness appears stable. Maintain healthy study habits.";

    return (
        <section className="px-6 pb-24">
            <div className="max-w-6xl mx-auto">
                <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-red-500/10 to-orange-500/10 backdrop-blur-2xl p-8">

                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-16 h-16 rounded-3xl bg-red-400/10 flex items-center justify-center">
                            <Brain className="w-8 h-8 text-red-300" />
                        </div>

                        <div>
                            <h2 className="text-4xl font-bold text-white">
                                Burnout Prediction Engine
                            </h2>

                            <p className="text-gray-400 mt-2">
                                AI-driven emotional risk analysis based on stress patterns.
                            </p>
                        </div>
                    </div>

                    {/* Risk Cards */}
                    <div className="grid md:grid-cols-3 gap-5">

                        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                            <h3 className="text-gray-400">
                                Average Stress Level
                            </h3>

                            <p className="mt-4 text-5xl font-bold text-white">
                                {averageStress}/10
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                            <h3 className="text-gray-400">
                                Burnout Risk
                            </h3>

                            <div className="mt-4 flex items-center gap-3">
                                <AlertTriangle className="w-8 h-8 text-orange-300" />

                                <p className="text-4xl font-bold text-white">
                                    {burnoutRisk}
                                </p>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                            <h3 className="text-gray-400">
                                Wellness Status
                            </h3>

                            <div className="mt-4 flex items-center gap-3">
                                <ShieldAlert className="w-8 h-8 text-cyan-300" />

                                <p className="text-3xl font-bold text-white">
                                    Active Monitoring
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Recommendation */}
                    <div className="mt-8 rounded-3xl border border-red-400/20 bg-red-400/5 p-6">
                        <h3 className="text-xl font-semibold text-red-300 mb-4">
                            AI Wellness Recommendation
                        </h3>

                        <p className="text-gray-300 leading-relaxed text-lg">
                            {recommendation}
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}