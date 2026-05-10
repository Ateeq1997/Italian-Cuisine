import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { images } from '../assets';
import { navItems } from '../data';

function SectionHeader({ title }) {
  return (
    <header className="section-header">
      <h3>{title}</h3>
    </header>
  );
}

function ReservationBar() {
  return (
    <section id="reservations">
      <div className="container">
        <SectionHeader title="Reservations" />
        <div className="row">
          <div className="col-md-12">
            <form className="form-row" onSubmit={(event) => event.preventDefault()}>
              <div className="control-group col-sm-3">
                <div className="form-group">
                  <div className="input-group date" id="date" data-target-input="nearest">
                    <input type="text" className="form-control datetimepicker-input" placeholder="Date" data-target="#date" />
                    <div className="input-group-append" data-target="#date" data-toggle="datetimepicker">
                      <div className="input-group-text"><i className="fa fa-calendar" /></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="control-group col-sm-3">
                <div className="form-group">
                  <div className="input-group date" id="time" data-target-input="nearest">
                    <input type="text" className="form-control datetimepicker-input" placeholder="Time" data-target="#time" />
                    <div className="input-group-append" data-target="#time" data-toggle="datetimepicker">
                      <div className="input-group-text"><i className="fa fa-calendar" /></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="control-group col-sm-3">
                <select className="custom-select" defaultValue="">
                  <option value="" disabled>Party Size</option>
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="3">3 People</option>
                  <option value="4">4 People</option>
                  <option value="5">5 People</option>
                  <option value="6">6 People</option>
                  <option value="7">7 People</option>
                  <option value="8">8 People</option>
                  <option value="9">9 People</option>
                  <option value="10">10 People</option>
                </select>
              </div>
              <div className="control-group col-sm-3">
                <button type="submit" className="btn btn-block btn-book">Book Now</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function renderDesktopItems(items, activePath) {
  return items.map((item) => {
    const hasChildren = Boolean(item.children?.length);

    if (hasChildren) {
      return (
        <li key={item.key} className="menu-has-children">
          <a href="#" className="sf-with-ul" onClick={(event) => event.preventDefault()}>{item.label}</a>
          <ul>{renderDesktopItems(item.children, activePath)}</ul>
        </li>
      );
    }

    const isActive = item.to === activePath;

    return (
      <li key={item.key} className={isActive ? 'menu-active' : ''}>
        <Link to={item.to}>{item.label}</Link>
      </li>
    );
  });
}

function renderMobileItems(items, openItems, toggleMobileItem) {
  return items.map((item) => {
    const hasChildren = Boolean(item.children?.length);
    const isOpen = Boolean(openItems[item.key]);

    if (hasChildren) {
      return (
        <li key={item.key} className="menu-has-children">
          <a
            href="#"
            onClick={(event) => {
              event.preventDefault();
              toggleMobileItem(item.key);
            }}
          >
            {item.label}
          </a>
          <i
            className={`fa ${isOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`}
            onClick={() => toggleMobileItem(item.key)}
          />
          <ul style={{ display: isOpen ? 'block' : 'none' }}>
            {renderMobileItems(item.children, openItems, toggleMobileItem)}
          </ul>
        </li>
      );
    }

    return (
      <li key={item.key}>
        <Link to={item.to}>{item.label}</Link>
      </li>
    );
  });
}

function Navigation({ activePath, mobileNavOpen, openItems, toggleMobileNav, toggleMobileItem }) {
  return (
    <>
      <header id="header">
        <div className="container">
          <nav id="nav-menu-container">
            <ul className="nav-menu sf-arrows">
              {renderDesktopItems(navItems, activePath)}
            </ul>
          </nav>
        </div>
      </header>

      <button type="button" id="mobile-nav-toggle" onClick={toggleMobileNav}>
        <i className={`fa ${mobileNavOpen ? 'fa-times' : 'fa-bars'}`} />
      </button>

      <nav id="mobile-nav" aria-hidden={!mobileNavOpen}>
        <ul>
          {renderMobileItems(navItems, openItems, toggleMobileItem)}
        </ul>
      </nav>

      <div
        id="mobile-body-overly"
        style={{ display: mobileNavOpen ? 'block' : 'none' }}
        onClick={toggleMobileNav}
      />
    </>
  );
}

function Footer() {
  return (
    <footer id="footer">
      <div className="container">
        <div className="row">
          <div className="col-sm-6">
            <div className="copyright">
              <p>&copy; 2026 Italian Cuisine. All Rights Reserved.</p>
            </div>
          </div>
          <div className="col-sm-6">
            <ul className="icon">
              <li><a href="/" onClick={(event) => event.preventDefault()} className="fa fa-twitter" /></li>
              <li><a href="/" onClick={(event) => event.preventDefault()} className="fa fa-facebook" /></li>
              <li><a href="/" onClick={(event) => event.preventDefault()} className="fa fa-pinterest" /></li>
              <li><a href="/" onClick={(event) => event.preventDefault()} className="fa fa-google-plus" /></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

function BackToTop({ visible }) {
  return (
    <button
      type="button"
      className="back-to-top"
      style={{ display: visible ? 'block' : 'none' }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
    >
      <i className="fa fa-chevron-up" />
    </button>
  );
}

export default function Layout() {
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [openItems, setOpenItems] = useState({});
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);

  useEffect(() => {
    setMobileNavOpen(false);
    setOpenItems({});
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('mobile-nav-active', mobileNavOpen);
    return () => document.body.classList.remove('mobile-nav-active');
  }, [mobileNavOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 100;
      setShowBackToTop(scrolled);
      setHeaderScrolled(scrolled);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileNav = () => {
    setMobileNavOpen((currentValue) => !currentValue);
  };

  const toggleMobileItem = (key) => {
    setOpenItems((currentValue) => ({
      ...currentValue,
      [key]: !currentValue[key],
    }));
  };

  return (
    <>
      <section id="top-header">
        <div className="logo">
          <img src={images.logo} alt="Italian Cuisine" />
        </div>
      </section>

      <Navigation
        activePath={location.pathname}
        mobileNavOpen={mobileNavOpen}
        openItems={openItems}
        toggleMobileNav={toggleMobileNav}
        toggleMobileItem={toggleMobileItem}
      />

      <main className={headerScrolled ? 'header-scrolled' : ''}>
        <ReservationBar />
        <Outlet />
      </main>

      <Footer />
      <BackToTop visible={showBackToTop} />
    </>
  );
}