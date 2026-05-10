import { AboutSection, ContactSection, FoodMenuSection, SubscriberSection, TeamSection, TestimonialsSection, WelcomeSection } from '../components/Sections';

export default function HomePage() {
  return (
    <>
      <WelcomeSection />
      <AboutSection />
      <FoodMenuSection />
      <TeamSection />
      <TestimonialsSection />
      <ContactSection />
      <SubscriberSection />
    </>
  );
}