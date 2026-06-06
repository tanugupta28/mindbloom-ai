import {
    Smile,
    Frown,
    Brain,
    Angry,
    HeartCrack,
} from "lucide-react";

export const moods = [
    {
        label: "Happy",
        icon: Smile,
        color: "text-green-400",
        bg: "bg-green-500/10",
    },
    {
        label: "Anxious",
        icon: Brain,
        color: "text-yellow-400",
        bg: "bg-yellow-500/10",
    },
    {
        label: "Stressed",
        icon: Angry,
        color: "text-red-400",
        bg: "bg-red-500/10",
    },
    {
        label: "Sad",
        icon: Frown,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
    },
    {
        label: "Burned Out",
        icon: HeartCrack,
        color: "text-purple-400",
        bg: "bg-purple-500/10",
    },
];