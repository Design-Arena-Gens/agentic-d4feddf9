import { FeatureGrid } from "@/components/FeatureGrid";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { HeroSection } from "@/components/HeroSection";
import { MCQTrainer } from "@/components/MCQTrainer";
import { StudyTips } from "@/components/StudyTips";
import { TheoryNotesList } from "@/components/TheoryNotesList";

export default function Home() {
  return (
    <div className="space-y-16">
      <HeroSection />
      <FeatureGrid />
      <MCQTrainer />
      <FlashcardDeck />
      <TheoryNotesList />
      <StudyTips />
    </div>
  );
}
