"use client";

import { useState } from "react";
import { Smile, Meh, Frown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useMoodStore } from "@/store/mood-store";

const moods = [
    {
        label: "Happy",
        icon: Smile,
        color: "bg-green-400/20 border-green-400/30",
    },
    {
        label: "Neutral",
        icon: Meh,
        color: "bg-yellow-400/20 border-yellow-400/30",
    },
    {
        label: "Stressed",
        icon: Frown,
        color: "bg-red-400/20 border-red-400/30",
    },
];

export default function MoodLogger() {
    const [selectedMood, setSelectedMood] = useState("");
    const [note, setNote] = useState("");

    const { addMood } = useMoodStore();

    const handleSubmit = () => {
        if (!selectedMood) return;

        addMood(selectedMood, note);

        setSelectedMood("");
        setNote("");
    };

    return (
        <section className="px-6 pb-24">
            <div className="max-w-5xl mx-auto">

                <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8">

                    <h2 className="text-4xl font-bold text-white">
                        Daily Mood Check-In
                    </h2>

                    <p className="mt-4 text-gray-400">
                        Reflect on your emotions and mental wellness today.
                    </p>

                    {/* Mood Buttons */}
                    <div className="grid md:grid-cols-3 gap-5 mt-10">

                        {moods.map((mood) => {
                            const Icon = mood.icon;

                            return (
                                <button
                                    key={mood.label}
                                    onClick={() => setSelectedMood(mood.label)}
                                    className={`rounded-3xl border p-8 transition hover:scale-[1.02]
                  ${selectedMood === mood.label
                                            ? mood.color
                                            : "border-white/10 bg-white/5"
                                        }`}
                                >

                                    <Icon className="w-10 h-10 text-white mx-auto" />

                                    <p className="mt-4 text-white text-xl font-semibold">
                                        {mood.label}
                                    </p>

                                </button>
                            );
                        })}

                    </div>

                    {/* Journal */}
                    <div className="mt-10">
                        <Textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Write about how you're feeling..."
                            className="min-h-[140px] bg-white/5 border-white/10 text-white"
                        />
                    </div>

                    {/* Submit */}
                    <Button
                        onClick={handleSubmit}
                        className="mt-8 bg-cyan-400 hover:bg-cyan-300 text-black rounded-full px-8"
                    >
                        Save Mood Entry
                    </Button>

                </div>

            </div>
        </section>
    );
}