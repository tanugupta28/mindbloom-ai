import { Brain, HeartPulse, MoonStar, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import FocusTimer from "@/components/focus/focus-timer";
import MoodSection from "@/components/mood/mood-section";
import WellnessJournal from "@/components/ai/wellness-journal";
import CalmMode from "@/components/calm-mode/calm-mode";
import StressAnalytics from "@/components/analytics/stress-analytics";
import FloatingAI from "@/components/ai/floating-ai";
import BurnoutPredictor from "@/components/analytics/burnout-predictor";
import WellnessDashboard from "@/components/dashboard/wellness-dashboard";
import MoodLogger from "@/components/mood/mood-logger";
import MoodHistory from "@/components/mood/mood-history";

const features = [
  {
    title: "Mood Tracking",
    description:
      "Track your emotions daily and understand your mental wellness journey.",
    icon: HeartPulse,
  },
  {
    title: "Burnout Detection",
    description:
      "Identify stress patterns before they become overwhelming.",
    icon: Brain,
  },
  {
    title: "Calm Mode",
    description:
      "Relax with breathing exercises and peaceful mindfulness tools.",
    icon: MoonStar,
  },
];

export default function Home() {

  return (
    <main className="min-h-screen bg-[#07111f] text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative px-6 py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6">
            <Sparkles className="w-4 h-4 text-cyan-300" />

            <span className="text-sm text-gray-300">
              AI Wellness Companion for Students
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            MindBloom AI
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A calming mental wellness platform helping students manage stress,
            burnout, anxiety, and emotional health during exams and result
            seasons.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              className="rounded-full px-8 bg-cyan-400 hover:bg-cyan-300 text-black"
            >
              Get Started
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 border-white/20 bg-transparent text-white hover:bg-white/10"
            >
              Explore Features
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card
                key={feature.title}
                className="bg-white/5 border-white/10 backdrop-blur-xl rounded-3xl"
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-cyan-300" />
                  </div>

                  <h3 className="text-2xl font-semibold text-white mb-4">
                    {feature.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Mood Section */}
      <WellnessDashboard />
      <MoodSection />

      {/* AI Wellness Journal */}
      <WellnessJournal />
      <MoodLogger />
      <MoodHistory />
      <CalmMode />
      <StressAnalytics />
      <FocusTimer />
      <BurnoutPredictor />
      <FloatingAI />
    </main>
  );
}