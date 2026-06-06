const moods = [
    "bg-green-400",
    "bg-yellow-400",
    "bg-red-400",
    "bg-blue-400",
    "bg-purple-400",
];

export default function EmotionHeatmap() {
    return (
        <section className="px-6 pb-24">
            <div className="max-w-6xl mx-auto">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

                    <h2 className="text-3xl font-bold text-white mb-6">
                        Emotion Heatmap
                    </h2>

                    <div className="grid grid-cols-7 gap-3">
                        {Array.from({ length: 35 }).map((_, index) => (
                            <div
                                key={index}
                                className={`aspect-square rounded-xl ${moods[Math.floor(Math.random() * moods.length)]
                                    } opacity-80`}
                            />
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}