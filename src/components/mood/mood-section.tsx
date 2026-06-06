import MoodCard from "./mood-card";
import { moods } from "@/lib/moods";

export default function MoodSection() {
    return (
        <section className="px-6 pb-24">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12 text-center">
                    <h2 className="text-4xl font-bold text-white">
                        How are you feeling today?
                    </h2>

                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                        Daily emotional check-ins help identify stress patterns
                        and improve mental wellness during exam preparation.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
                    {moods.map((mood) => (
                        <MoodCard
                            key={mood.label}
                            label={mood.label}
                            icon={mood.icon}
                            color={mood.color}
                            bg={mood.bg}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}