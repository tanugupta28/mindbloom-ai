"use client";

import { useEffect, useState } from "react";
import { MoonStar, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CalmMode() {
    const [isBreathing, setIsBreathing] = useState(false);
    const [scale, setScale] = useState("scale-100");

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isBreathing) {
            interval = setInterval(() => {
                setScale((prev) =>
                    prev === "scale-100"
                        ? "scale-125"
                        : "scale-100"
                );
            }, 4000);
        }

        return () => clearInterval(interval);
    }, [isBreathing]);

    return (
        <section className="px-6 pb-24">
            <div className="max-w-5xl mx-auto">
                <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 backdrop-blur-2xl p-10 text-center overflow-hidden relative">

                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_50%)]" />

                    <div className="relative z-10">
                        <div className="w-20 h-20 rounded-3xl bg-cyan-400/10 flex items-center justify-center mx-auto mb-6">
                            <MoonStar className="w-10 h-10 text-cyan-300" />
                        </div>

                        <h2 className="text-4xl font-bold text-white">
                            Calm Mode
                        </h2>

                        <p className="mt-4 text-gray-300 max-w-2xl mx-auto leading-relaxed">
                            Pause for a moment. Breathe slowly and allow your mind
                            to relax during stressful study sessions.
                        </p>

                        {/* Breathing Circle */}
                        <div className="mt-14 flex justify-center">
                            <div
                                className={`w-48 h-48 rounded-full bg-cyan-400/20 border border-cyan-300/30 transition-transform duration-[4000ms] ease-in-out ${scale} flex items-center justify-center`}
                            >
                                <div className="w-28 h-28 rounded-full bg-cyan-300/30 backdrop-blur-xl" />
                            </div>
                        </div>

                        <div className="mt-12">
                            <Button
                                onClick={() => setIsBreathing(!isBreathing)}
                                className="bg-cyan-400 hover:bg-cyan-300 text-black rounded-full px-8"
                            >
                                {isBreathing ? (
                                    <>
                                        <Pause className="w-5 h-5 mr-2" />
                                        Stop Breathing
                                    </>
                                ) : (
                                    <>
                                        <Play className="w-5 h-5 mr-2" />
                                        Start Breathing
                                    </>
                                )}
                            </Button>
                        </div>

                        <p className="mt-6 text-sm text-gray-400">
                            Inhale deeply for 4 seconds • Exhale slowly for 4 seconds
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}