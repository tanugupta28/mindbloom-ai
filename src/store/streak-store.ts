import { create } from "zustand";

type StreakStore = {
    streak: number;
    lastCheckIn: string | null;
    updateStreak: () => void;
};

export const useStreakStore = create<StreakStore>((set) => ({
    streak: 0,
    lastCheckIn: null,

    updateStreak: () => {
        const today = new Date().toDateString();

        set((state) => {
            if (state.lastCheckIn === today) {
                return state;
            }

            return {
                streak: state.streak + 1,
                lastCheckIn: today,
            };
        });
    },
}));