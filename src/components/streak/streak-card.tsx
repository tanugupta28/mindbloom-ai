"use client";

import { Flame } from "lucide-react";
import { useStreakStore } from "@/store/streak-store";

export default function StreakCard() {
    const { streak } = useStreakStore();

    return (
        <div className="rounded-3xl border border-orange-400/20 bg-orange-400/10 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-orange-400/20 flex items-center justify-center">
                    <Flame className="w-7 h-7 text-orange-300" />
                </div>

                <div>
                    <h3 className="text-2xl font-bold text-white">
                        {streak} Day Streak
                    </h3>

                    <p className="text-gray-400">
                        Keep showing up for yourself.
                    </p>
                </div>
            </div>
        </div>
    );
}