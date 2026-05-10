import { images } from './assets';

export const menuItems = [
  { title: 'Truffle Mushroom Pasta', price: '$20', image: images.menu1 },
  { title: 'Margherita Classica', price: '$15', image: images.menu2 },
  { title: 'Roasted Garlic Ravioli', price: '$12', image: images.menu3 },
  { title: 'Tuscan Herb Chicken', price: '$18', image: images.menu4 },
  { title: 'Seafood Linguine', price: '$25', image: images.menu5 },
  { title: 'Tomato Basil Bruschetta', price: '$10', image: images.menu6 },
  { title: 'Creamy Risotto Milanese', price: '$18', image: images.menu7 },
  { title: 'Tiramisu Slice', price: '$14', image: images.menu8 },
  { title: 'Four Cheese Gnocchi', price: '$22', image: images.menu9, responsiveClass: 'd-sm-none d-md-block d-lg-none' },
];

export const teamMembers = [
  { name: 'Chef Luca Moretti', image: images.team1 },
  { name: 'Gianna Bellini', image: images.team2 },
  { name: 'Marco De Santis', image: images.team3 },
  { name: 'Elena Romano', image: images.team4 },
];

export const testimonials = [
  {
    name: 'Sofia Bennett',
    role: 'Private Dining Guest',
    image: images.testimonial1,
    quote:
      'Italian Cuisine feels polished without being formal. The service was thoughtful, the room was beautiful, and every course arrived with the kind of detail you expect from a standout restaurant.',
  },
  {
    name: 'Marcus Lee',
    role: 'Weekend Regular',
    image: images.testimonial2,
    quote:
      'The pasta is consistently excellent and the atmosphere always feels welcoming. It is the kind of place you recommend once and then keep coming back to with friends and family.',
  },
  {
    name: 'Camila Torres',
    role: 'Event Host',
    image: images.testimonial3,
    quote:
      'We hosted a celebration dinner here and the entire experience felt seamless. The food was vibrant, the staff stayed ahead of every detail, and the evening left a lasting impression on our guests.',
  },
];

export const cartItems = [
  { menu: 'Truffle Mushroom Pasta', price: 20, quantity: 1 },
  { menu: 'Roasted Garlic Ravioli', price: 12, quantity: 2 },
  { menu: 'Tuscan Herb Chicken', price: 18, quantity: 1 },
];

export const navItems = [
  { key: 'home', label: 'Home', to: '/' },
  { key: 'about', label: 'About', to: '/about' },
  { key: 'menu', label: 'Menu', to: '/menu' },
  { key: 'order', label: 'Online Order', to: '/order' },
  {
    key: 'pages',
    label: 'Pages',
    children: [
      { key: 'login', label: 'Login', to: '/login' },
      {
        key: 'drop-down',
        label: 'Drop Down',
        children: [
          { key: 'drop-down-1', label: 'Drop Down 1', to: '/' },
          { key: 'drop-down-2', label: 'Drop Down 2', to: '/' },
        ],
      },
    ],
  },
  { key: 'contact', label: 'Contact', to: '/contact' },
];