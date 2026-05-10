import { CheckoutSection, FoodMenuSection, MenuAndCartSection, SubscriberSection } from '../components/Sections';

export default function OrderPage() {
  return (
    <>
      <FoodMenuSection />
      <MenuAndCartSection />
      <CheckoutSection />
      <SubscriberSection />
    </>
  );
}