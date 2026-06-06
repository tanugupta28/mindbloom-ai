type MoodCardProps = {
    label: string;
    icon: React.ElementType;
    color: string;
    bg: string;
};

export default function MoodCard({
    label,
    icon: Icon,
    color,
    bg,
}: MoodCardProps) {
    return (
        <button
            className={`group rounded-3xl border border-white/10 ${bg} p-6 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-cyan-400/30 focus:outline-none focus:ring-2 focus:ring-cyan-400`}
        >
            <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center ${bg} mx-auto`}
            >
                <Icon className={`w-7 h-7 ${color}`} />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-white">
                {label}
            </h3>
        </button>
    );
}