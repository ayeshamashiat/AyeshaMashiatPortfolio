import { existsSync } from "node:fs";
import { join } from "node:path";
import { HeroSection } from "@/components/sections/HeroSection";
import { LatelySection } from "@/components/sections/LatelySection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { WritingSection } from "@/components/sections/WritingSection";
import { PuzzlesSection } from "@/components/sections/PuzzlesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FloatingCv } from "@/components/ui/FloatingCv";
import { Navbar } from "@/components/ui/Navbar";
import { NewsTicker } from "@/components/ui/NewsTicker";
import { getArrivals } from "@/lib/github";
import { getWeather } from "@/lib/weather";
import { PrayerBulletin } from "@/components/ui/PrayerBox";

export default async function Home() {
  // The CV button only shows once the PDF is actually in /public.
  const hasCv = existsSync(join(process.cwd(), "public", "AyeshaMashiatResume.pdf"));
  const [arrivals, weather] = await Promise.all([getArrivals(), getWeather()]);

  return (
    <main className="relative min-h-screen">
      <Navbar hasCv={hasCv} />
      <div className="px-6 pt-4 md:px-12 lg:px-24">
        <PrayerBulletin />
        <NewsTicker arrivals={arrivals} />
      </div>
      <HeroSection weather={weather} />
      <LatelySection arrivals={arrivals} />
      <ProjectsSection />
      <ResearchSection />
      <JourneySection />
      <SkillsSection />
      <WritingSection />
      <PuzzlesSection />
      <ContactSection />
      {hasCv && <FloatingCv />}
    </main>
  );
}
