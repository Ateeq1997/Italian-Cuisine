const asset = (fileName) => new URL(`../img/${fileName}`, import.meta.url).href;

export const images = {
  logo: asset('logo.png'),
  aboutUs: asset('about-us.jpg'),
  testimonialBg: asset('testimonial-bg.jpg'),
  creditCards: asset('credit-cards.png'),
  menu1: asset('menu-1.jpg'),
  menu2: asset('menu-2.jpg'),
  menu3: asset('menu-3.jpg'),
  menu4: asset('menu-4.jpg'),
  menu5: asset('menu-5.jpg'),
  menu6: asset('menu-6.jpg'),
  menu7: asset('menu-7.jpg'),
  menu8: asset('menu-8.jpg'),
  menu9: asset('menu-9.jpg'),
  team1: asset('team-1.jpg'),
  team2: asset('team-2.jpg'),
  team3: asset('team-3.jpg'),
  team4: asset('team-4.jpg'),
  testimonial1: asset('testimonial-1.jpg'),
  testimonial2: asset('testimonial-2.jpg'),
  testimonial3: asset('testimonial-3.jpg'),
};