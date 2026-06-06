import { create } from "zustand";

type MoodEntry = {
    mood: string;
    note: string;
    date: string;
};

type MoodStore = {
    moods: MoodEntry[];
    addMood: (mood: string, note: string) => void;
};

export const useMoodStore = create<MoodStore>((set) => ({
    moods: [],

    addMood: (mood, note) =>
        set((state) => ({
            moods: [
                ...state.moods,
                {
                    mood,
                    note,
                    date: new Date().toLocaleDateString(),
                },
            ],
        })),
}));