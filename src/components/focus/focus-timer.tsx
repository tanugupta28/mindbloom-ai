"use client";

import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FocusTimer() {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let timer: NodeJS.Timeout;

        if (isRunning && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        }

        return () => clearInterval(timer);
    }, [isRunning, timeLeft]);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const resetTimer = () => {
        setIsRunning(false);
        setTimeLeft(25 * 60);
    };

    return (
        <section className="px-6 pb-24">
            <div className="max-w-5xl mx-auto">
                <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 backdrop-blur-2xl p-10 text-center">

                    <h2 className="text-4xl font-bold text-white">
                        Smart Focus Timer
                    </h2>

                    <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
                        Stay productive without burnout using focused study sessions
                        and mindful recovery breaks.
                    </p>

                    {/* Timer Circle */}
                    <div className="mt-14 flex justify-center">
                        <div className="w-72 h-72 rounded-full border-[12px] border-cyan-400/30 flex items-center justify-center bg-white/5 backdrop-blur-xl">

                            <div>
                                <h3 className="text-6xl font-bold text-white tracking-tight">
                                    {String(minutes).padStart(2, "0")}:
                                    {String(seconds).padStart(2, "0")}
                                </h3>

                                <p className="mt-3 text-gray-400">
                                    Focus Session
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="mt-12 flex justify-center gap-4 flex-wrap">

                        <Button
                            onClick={() => setIsRunning(!isRunning)}
                            className="bg-cyan-400 hover:bg-cyan-300 text-black rounded-full px-8"
                        >
                            {isRunning ? (
                                <>
                                    <Pause className="w-5 h-5 mr-2" />
                                    Pause
                                </>
                            ) : (
                                <>
                                    <Play className="w-5 h-5 mr-2" />
                                    Start Focus
                                </>
                            )}
                        </Button>

                        <Button
                            onClick={resetTimer}
                            variant="outline"
                            className="rounded-full border-white/20 bg-transparent text-white hover:bg-white/10 px-8"
                        >
                            <RotateCcw className="w-5 h-5 mr-2" />
                            Reset
                        </Button>

                    </div>

                    {/* Wellness Tips */}
                    <div className="grid md:grid-cols-3 gap-5 mt-14">

                        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                            <h3 className="text-cyan-300 font-semibold">
                                Focus Tip
                            </h3>

                            <p className="mt-3 text-gray-400 text-sm leading-relaxed">
                                Study in distraction-free 25 minute sessions for better retention.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                            <h3 className="text-purple-300 font-semibold">
                                Recovery
                            </h3>

                            <p className="mt-3 text-gray-400 text-sm leading-relaxed">
                                Take 5 minute breaks to reduce mental fatigue and burnout.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                            <h3 className="text-green-300 font-semibold">
                                Balance
                            </h3>

                            <p className="mt-3 text-gray-400 text-sm leading-relaxed">
                                Consistent focus matters more than over-studying for long hours.
                            </p>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}