"use client";

import { useMoodStore } from "@/store/mood-store";

export default function MoodHistory() {
    const { moods } = useMoodStore();

    return (
        <section className="px-6 pb-24">
            <div className="max-w-5xl mx-auto">

                <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8">

                    <h2 className="text-4xl font-bold text-white">
                        Mood Timeline
                    </h2>

                    <p className="mt-4 text-gray-400">
                        Track emotional patterns across your preparation journey.
                    </p>

                    <div className="mt-10 space-y-5">

                        {moods.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center text-gray-500">
                                No mood entries yet.
                            </div>
                        ) : (
                            moods.map((entry, index) => (
                                <div
                                    key={index}
                                    className="rounded-2xl border border-white/10 bg-white/5 p-5"
                                >

                                    <div className="flex items-center justify-between">
                                        <h3 className="text-xl font-semibold text-white">
                                            {entry.mood}
                                        </h3>

                                        <p className="text-gray-500 text-sm">
                                            {entry.date}
                                        </p>
                                    </div>

                                    <p className="mt-3 text-gray-300 leading-relaxed">
                                        {entry.note || "No journal note added."}
                                    </p>

                                </div>
                            ))
                        )}

                    </div>

                </div>

            </div>
        </section>
    );
}