"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export default function WellnessJournal() {
    const [entry, setEntry] = useState("");
    const [response, setResponse] = useState("");

    const generateReflection = () => {
        if (!entry.trim()) return;

        let aiMessage =
            "You are doing better than you think. Remember to rest and take small breaks.";

        if (entry.toLowerCase().includes("stress")) {
            aiMessage =
                "Stress is temporary. Try deep breathing and avoid overloading yourself today.";
        }

        if (entry.toLowerCase().includes("tired")) {
            aiMessage =
                "Your mind needs recovery. Sleep, hydration, and short breaks can help you feel better.";
        }

        if (entry.toLowerCase().includes("anxious")) {
            aiMessage =
                "Anxiety during exams is normal. Focus on progress, not perfection.";
        }

        setResponse(aiMessage);
    };

    return (
        <section className="px-6 pb-24">
            <div className="max-w-4xl mx-auto">
                <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-cyan-400/10 flex items-center justify-center">
                            <Sparkles className="w-6 h-6 text-cyan-300" />
                        </div>

                        <div>
                            <h2 className="text-3xl font-bold text-white">
                                AI Wellness Journal
                            </h2>

                            <p className="text-gray-400 mt-1">
                                Reflect on your emotions and receive calming wellness guidance.
                            </p>
                        </div>
                    </div>

                    <Textarea
                        value={entry}
                        onChange={(e) => setEntry(e.target.value)}
                        placeholder="Write how you're feeling today..."
                        className="min-h-[180px] bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                    />

                    <Button
                        onClick={generateReflection}
                        className="mt-6 bg-cyan-400 hover:bg-cyan-300 text-black"
                    >
                        Generate Reflection
                    </Button>

                    {response && (
                        <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-6">
                            <h3 className="text-xl font-semibold text-cyan-300 mb-3">
                                AI Wellness Insight
                            </h3>

                            <p className="text-gray-300 leading-relaxed">
                                {response}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}