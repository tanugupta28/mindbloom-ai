"use client";

import { useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const aiResponses: Record<string, string> = {
    stress:
        "It's okay to feel stressed during exams. Try taking a short break and breathing deeply.",
    anxiety:
        "Anxiety is temporary. Focus on one task at a time instead of everything together.",
    burnout:
        "Burnout happens when your mind is overloaded. Rest and recovery are productive too.",
    tired:
        "Mental fatigue can reduce concentration. Hydration and sleep can help restore focus.",
    motivation:
        "Progress matters more than perfection. Small consistent efforts create big results.",
};

export default function FloatingAI() {
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [chat, setChat] = useState<
        { sender: string; text: string }[]
    >([]);

    const handleSend = () => {
        if (!message.trim()) return;

        const lowerMessage = message.toLowerCase();

        let response =
            "I'm here for you. Remember to take care of your mental well-being.";

        Object.keys(aiResponses).forEach((keyword) => {
            if (lowerMessage.includes(keyword)) {
                response = aiResponses[keyword];
            }
        });

        setChat((prev) => [
            ...prev,
            {
                sender: "user",
                text: message,
            },
            {
                sender: "ai",
                text: response,
            },
        ]);

        setMessage("");
    };

    return (
        <>
            {/* Floating Button */}
            <button
                onClick={() => setOpen(true)}
                className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-cyan-400 text-black flex items-center justify-center shadow-2xl hover:scale-105 transition z-50"
            >
                <Bot className="w-8 h-8" />
            </button>

            {/* Chat Window */}
            {open && (
                <div className="fixed bottom-24 right-6 w-[360px] h-[520px] rounded-3xl border border-white/10 bg-[#07111f]/95 backdrop-blur-2xl shadow-2xl flex flex-col overflow-hidden z-50">

                    {/* Header */}
                    <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                        <div>
                            <h2 className="text-white font-semibold">
                                AI Wellness Coach
                            </h2>

                            <p className="text-xs text-gray-400">
                                Emotional support assistant
                            </p>
                        </div>

                        <button
                            onClick={() => setOpen(false)}
                            className="text-gray-400 hover:text-white"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Chat Area */}
                    <div className="flex-1 overflow-y-auto p-5 space-y-4">

                        {chat.length === 0 && (
                            <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                                <p className="text-sm text-gray-300 leading-relaxed">
                                    Hi 👋 I’m your AI wellness assistant.
                                    Tell me how you're feeling today.
                                </p>
                            </div>
                        )}

                        {chat.map((msg, index) => (
                            <div
                                key={index}
                                className={`rounded-2xl p-4 text-sm leading-relaxed ${msg.sender === "user"
                                        ? "bg-cyan-400 text-black ml-auto max-w-[80%]"
                                        : "bg-white/5 border border-white/10 text-gray-300 max-w-[85%]"
                                    }`}
                            >
                                {msg.text}
                            </div>
                        ))}

                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-white/10 flex gap-3">
                        <Input
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Share your thoughts..."
                            className="bg-white/5 border-white/10 text-white"
                        />

                        <Button
                            onClick={handleSend}
                            className="bg-cyan-400 hover:bg-cyan-300 text-black"
                        >
                            <Send className="w-4 h-4" />
                        </Button>
                    </div>

                </div>
            )}
        </>
    );
}