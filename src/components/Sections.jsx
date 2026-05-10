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
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas gravida sollicitudin turpis id posuere.
          Fusce nec rhoncus nibh. Fusce arcu libero, euismod eget commodo at, venenatis a nisi. Sed faucibus metus sed leo vulputate blandit.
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
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam convallis quam sed tincidunt accumsan.
                Aliquam at tincidunt tortor, ac porta turpis. Curabitur lacinia venenatis semper.
              </p>
              <p>
                Aliquam ut nibh ut lacus posuere facilisis. Vestibulum ullamcorper arcu et bibendum ultrices. Suspendisse rutrum turpis vitae.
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
        <SectionHeader title="Meet Our Chef" />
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
                <p>Monday-Friday: 7am to 12am</p>
                <p>Saturday: 5pm to 12am</p>
                <p>Sunday: 9am to 12am</p>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="contact-col-2">
              <div className="contact-info">
                <h4>Contact Info</h4>
                <p>4137 State Street, CA, USA</p>
                <p><a href="tel:+1-234-567-8900">+1-234-567-8900</a></p>
                <p><a href="mailto:info@example.com">info@example.com</a></p>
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
        <SectionHeader title="Get Latest Food Info" />
        <div className="row">
          <div className="col-12">
            <form className="form-inline" onSubmit={(event) => event.preventDefault()}>
              <div className="form-group">
                <input type="email" className="form-control" placeholder="Enter Your Email" />
              </div>
              <button type="submit" className="btn">Submit</button>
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
        <SectionHeader title="Registration / Login" />
        <div className="row">
          <div className="col-md-6">
            <div className="login-col-1">
              <div className="login-form">
                <form onSubmit={(event) => event.preventDefault()}>
                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <input type="text" className="form-control" placeholder="Your Name" required />
                    </div>
                    <div className="form-group col-md-6">
                      <input type="email" className="form-control" placeholder="Your Email" required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <input type="password" className="form-control" placeholder="Your Password" required />
                    </div>
                    <div className="form-group col-md-6">
                      <input type="password" className="form-control" placeholder="Repeat Your Password" required />
                    </div>
                  </div>
                  <div><button type="submit">Send Message</button></div>
                </form>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="login-col-2">
              <div className="login-form">
                <form onSubmit={(event) => event.preventDefault()}>
                  <div className="form-group">
                    <input type="email" className="form-control" placeholder="Your Email" required />
                  </div>
                  <div className="form-group">
                    <input type="password" className="form-control" placeholder="Your Password" required />
                  </div>
                  <div><button type="submit">Send Message</button></div>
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
        <SectionHeader title="Cart" />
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
              <button type="button">Checkout</button>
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
        <SectionHeader title="Checkout" />
        <div className="row">
          <div className="col-md-12">
            <form className="form" onSubmit={(event) => event.preventDefault()}>
              <div className="form-row">
                <div className="form-group col-md-6">
                  <input type="text" className="form-control" placeholder="Name" />
                </div>
                <div className="form-group col-md-6">
                  <input type="email" className="form-control" placeholder="Email" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group col-md-6">
                  <input type="text" className="form-control" placeholder="Address" />
                </div>
                <div className="form-group col-md-6">
                  <input type="text" className="form-control" placeholder="City" />
                </div>
              </div>
            <div className="cards">
              <p>Accepted Cards:</p>
              <img src={images.creditCards} alt="Accepted credit cards" />
            </div>
            <div className="button">
              <button type="submit">Place Order</button>
            </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}