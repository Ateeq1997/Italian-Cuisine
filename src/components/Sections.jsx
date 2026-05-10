import { useState } from 'react';
import { Link } from 'react-router-dom';
import { images } from '../assets';
import { cartItems, menuItems, teamMembers, testimonials } from '../data';

function SectionHeader({ title }) {
  return (
    <header className="section-header">
      <h3>{title}</h3>
    </header>
  );
}

export function WelcomeSection() {
  return (
    <section id="welcome">
      <div className="container">
        <h3>Welcome to Italian Cuisine</h3>
        <p>
          Italian Cuisine brings together handmade pasta, wood-fired classics, and warm neighborhood hospitality in one elegant dining experience.
          From slow-simmered sauces to seasonal ingredients sourced with care, every plate is prepared to feel timeless, generous, and genuinely memorable.
        </p>
        <Link to="/order">Book Now</Link>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" style={{ background: '#ffffff' }}>
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <div className="about-col-left" />
          </div>
          <div className="col-md-6">
            <div className="about-col-right">
              <SectionHeader title="About Us" />
              <ul className="icon">
                <li><a href="/" onClick={(event) => event.preventDefault()} className="fa fa-twitter" /></li>
                <li><a href="/" onClick={(event) => event.preventDefault()} className="fa fa-facebook" /></li>
                <li><a href="/" onClick={(event) => event.preventDefault()} className="fa fa-pinterest" /></li>
                <li><a href="/" onClick={(event) => event.preventDefault()} className="fa fa-google-plus" /></li>
              </ul>
              <p>
                Built around the spirit of a modern Italian trattoria, our restaurant blends classic recipes with polished presentation.
                Guests come for the rich flavors and stay for the relaxed atmosphere, attentive service, and signature dishes crafted with precision.
              </p>
              <p>
                Whether you are planning a family dinner, a date night, or a private celebration, Italian Cuisine is designed to feel inviting,
                refined, and consistently worth returning to.
              </p>
              <Link className="btn" to="/about">Learn More</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FoodMenuSection() {
  return (
    <section id="food-menu">
      <div className="container">
        <SectionHeader title="delicious Food Menu" />
        <div className="row">
          {menuItems.map((item) => (
            <div key={item.title} className={`col-sm-6 col-md-4 col-lg-3 ${item.responsiveClass ?? ''}`.trim()}>
              <div className="single-menu">
                <img className="img-fluid" src={item.image} alt={item.title} />
                <div>{item.price}</div>
                <h4>{item.title}</h4>
                <Link to="/order">Order Now</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TeamSection() {
  return (
    <section id="team">
      <div className="container">
        <SectionHeader title="Meet Our Culinary Team" />
        <div className="row">
          {teamMembers.map((member) => (
            <div key={member.name} className="col-sm-6 col-md-3">
              <div className="single-team">
                <img src={member.image} alt={member.name} />
                <h4>{member.name}</h4>
                <ul className="icon">
                  <li><a href="/" onClick={(event) => event.preventDefault()} className="fa fa-twitter" /></li>
                  <li><a href="/" onClick={(event) => event.preventDefault()} className="fa fa-facebook" /></li>
                  <li><a href="/" onClick={(event) => event.preventDefault()} className="fa fa-google-plus" /></li>
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-bg wow fadeInUp">
      <div className="container">
        <SectionHeader title="Our Food Lovers" />
        {testimonials.map((testimonial) => (
          <div key={testimonial.name} className="row testimonial-item">
            <div className="col-sm-4">
              <div className="img">
                <img src={testimonial.image} className="testimonial-img" alt={testimonial.name} />
              </div>
            </div>
            <div className="col-sm-8">
              <div className="testimonial-content">
                <div className="content">
                  <h4>{testimonial.name}</h4>
                  <h5>{testimonial.role}</h5>
                  <p>
                    <i className="fa fa-quote-left" />
                    {testimonial.quote}
                    <i className="fa fa-quote-right" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact">
      <div className="container">
        <SectionHeader title="Contact Us" />
        <div className="row contact-detail">
          <div className="col-md-6">
            <div className="contact-col-1">
              <div className="contact-hours">
                <h4>Opening Hours</h4>
                <p>Monday-Thursday: 12pm to 10pm</p>
                <p>Friday-Saturday: 12pm to 11pm</p>
                <p>Sunday: 1pm to 9pm</p>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="contact-col-2">
              <div className="contact-info">
                <h4>Contact Info</h4>
                <p>220 Valencia Street, San Francisco, CA</p>
                <p><a href="tel:+1-415-555-0148">+1 (415) 555-0148</a></p>
                <p><a href="mailto:hello@italiancuisine.com">hello@italiancuisine.com</a></p>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6">
            <div className="contact-map">
              <iframe
                title="Italian Cuisine location"
                src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d12623.52751148822!2d-122.47260557388145!3d37.72245039905841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1s220%2C+San+Francisco%2C+California%2C+USA!5e0!3m2!1sen!2sbd!4v1555690883913!5m2!1sen!2sbd"
                frameBorder="0"
                style={{ border: 0 }}
                allowFullScreen
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="contact-form">
              <form onSubmit={(event) => event.preventDefault()}>
                <div className="form-row">
                  <div className="form-group col-md-6">
                    <input type="text" className="form-control" placeholder="Your Name" required />
                  </div>
                  <div className="form-group col-md-6">
                    <input type="email" className="form-control" placeholder="Your Email" required />
                  </div>
                </div>
                <div className="form-group">
                  <input type="text" className="form-control" placeholder="Subject" required />
                </div>
                <div className="form-group">
                  <textarea className="form-control" rows="5" placeholder="Message" required />
                </div>
                <div><button type="submit">Send Message</button></div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SubscriberSection() {
  return (
    <section id="subscriber">
      <div className="container">
        <SectionHeader title="Get Latest Offers & Events" />
        <div className="row">
          <div className="col-12">
            <form className="form-inline" onSubmit={(event) => event.preventDefault()}>
              <div className="form-group">
                <input type="email" className="form-control" placeholder="Enter your email" />
              </div>
              <button type="submit" className="btn">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LoginSection() {
  return (
    <section id="login">
      <div className="container">
        <SectionHeader title="Member Access" />
        <div className="row">
          <div className="col-md-6">
            <div className="login-col-1">
              <div className="login-form">
                <form onSubmit={(event) => event.preventDefault()}>
                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <input type="text" className="form-control" placeholder="Full Name" required />
                    </div>
                    <div className="form-group col-md-6">
                      <input type="email" className="form-control" placeholder="Email Address" required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <input type="password" className="form-control" placeholder="Create Password" required />
                    </div>
                    <div className="form-group col-md-6">
                      <input type="password" className="form-control" placeholder="Confirm Password" required />
                    </div>
                  </div>
                  <div><button type="submit">Create Account</button></div>
                </form>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="login-col-2">
              <div className="login-form">
                <form onSubmit={(event) => event.preventDefault()}>
                  <div className="form-group">
                    <input type="email" className="form-control" placeholder="Email Address" required />
                  </div>
                  <div className="form-group">
                    <input type="password" className="form-control" placeholder="Password" required />
                  </div>
                  <div><button type="submit">Sign In</button></div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MenuAndCartSection() {
  const [quantities, setQuantities] = useState(cartItems.map((item) => item.quantity));

  const updateQuantity = (index, delta) => {
    setQuantities((currentValue) => {
      const nextValue = [...currentValue];
      nextValue[index] = Math.max(0, nextValue[index] + delta);
      return nextValue;
    });
  };

  return (
    <section id="cart">
      <div className="container">
        <SectionHeader title="Your Order" />
        <div className="row">
          <div className="col-md-12">
            <div className="table-responsive-sm">
              <table className="table table-bordered table-hover">
                <thead className="thead-dark">
                  <tr>
                    <th scope="col">Menu</th>
                    <th scope="col">Price</th>
                    <th scope="col">Quantity</th>
                    <th scope="col">Total</th>
                    <th scope="col">Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item, index) => {
                    const total = item.price * quantities[index];

                    return (
                      <tr key={item.menu}>
                        <th scope="row">{item.menu}</th>
                        <td>${item.price}</td>
                        <td>
                          <div className="quantity">
                            <span className="dec q-btn" onClick={() => updateQuantity(index, -1)}>-</span>
                            <input type="text" value={quantities[index]} readOnly />
                            <span className="inc q-btn" onClick={() => updateQuantity(index, 1)}>+</span>
                          </div>
                        </td>
                        <td>${total}</td>
                        <td><a href="/" onClick={(event) => event.preventDefault()}><i className="fa fa-trash-o" /></a></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="button">
              <button type="button">Continue to Checkout</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CheckoutSection() {
  return (
    <section id="checkout">
      <div className="container">
        <SectionHeader title="Secure Checkout" />
        <div className="row">
          <div className="col-md-12">
            <form className="form" onSubmit={(event) => event.preventDefault()}>
              <div className="form-row">
                <div className="form-group col-md-6">
                  <input type="text" className="form-control" placeholder="Full Name" />
                </div>
                <div className="form-group col-md-6">
                  <input type="email" className="form-control" placeholder="Email Address" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group col-md-6">
                  <input type="text" className="form-control" placeholder="Street Address" />
                </div>
                <div className="form-group col-md-6">
                  <input type="text" className="form-control" placeholder="City" />
                </div>
              </div>
            <div className="cards">
              <p>Accepted Payment Methods:</p>
              <img src={images.creditCards} alt="Accepted credit cards" />
            </div>
            <div className="button">
              <button type="submit">Confirm Order</button>
            </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}