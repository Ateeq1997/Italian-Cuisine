import { images } from './assets';

export const menuItems = [
  { title: 'Lorem ipsum', price: '$20', image: images.menu1 },
  { title: 'Curabitur Commodo', price: '$15', image: images.menu2 },
  { title: 'Proin Tortor', price: '$12', image: images.menu3 },
  { title: 'Aliquam Erat', price: '$18', image: images.menu4 },
  { title: 'Curabitur Arcu Massa', price: '$25', image: images.menu5 },
  { title: 'Vestibulum Fringilla', price: '$10', image: images.menu6 },
  { title: 'Ullamcorper Facilisis', price: '$18', image: images.menu7 },
  { title: 'Integer Ullamcorper', price: '$14', image: images.menu8 },
  { title: 'Vestibulum Posuere', price: '$22', image: images.menu9, responsiveClass: 'd-sm-none d-md-block d-lg-none' },
];

export const teamMembers = [
  { name: 'Don Dennis', image: images.team1 },
  { name: 'Mary Tejeda', image: images.team2 },
  { name: 'Scott Williams', image: images.team3 },
  { name: 'Mary Hall', image: images.team4 },
];

export const testimonials = [
  {
    name: 'Jamie Boyd',
    role: 'VIP Client',
    image: images.testimonial1,
    quote:
      'Commodo sed hendrerit id, posuere tempus odio. Phasellus vel leo aliquam, interdum massa quis, aliquam sapien. Aliquam erat volutpat. Etiam nec feugiat libero. Phasellus in ipsum nunc.',
  },
  {
    name: 'Albert Cerrato',
    role: 'Regular Client',
    image: images.testimonial2,
    quote:
      'Proin ut dui dictum ligula condimentum cursus. Ut orci arcu, commodo sed hendrerit id, posuere tempus odio. Phasellus vel leo aliquam, interdum massa quis, aliquam sapien. Aliquam erat volutpat',
  },
  {
    name: 'Theresa Wood',
    role: 'VIP Client',
    image: images.testimonial3,
    quote:
      'Dictum ligula condimentum cursus commodo sed hendrerit id, posuere tempus odio. Phasellus vel leo aliquam, interdum massa quis, aliquam sapien. Aliquam erat volutpat. Etiam nec ultricies semper risus.',
  },
];

export const cartItems = [
  { menu: 'Lorem ipsum', price: 10, quantity: 1 },
  { menu: 'Proin Tortor', price: 15, quantity: 2 },
  { menu: 'Aliquam Erat', price: 20, quantity: 3 },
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