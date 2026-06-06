"use client";

import { useEffect, useState } from "react";

const messages = [
    "💧 Drink some water and relax.",
    "🧘 Take a mindful breathing break.",
    "📚 Small progress still matters.",
    "😴 Rest improves memory retention.",
];

export default function WellnessNotification() {
    const [message, setMessage] = useState("");

    useEffect(() => {
        const random =
            messages[Math.floor(Math.random() * messages.length)];

        setMessage(random);
    }, []);

    return (
        <div className="fixed top-6 right-6 z-50">
            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 backdrop-blur-xl px-5 py-4 text-white shadow-2xl">
                {message}
            </div>
        </div>
    );
}