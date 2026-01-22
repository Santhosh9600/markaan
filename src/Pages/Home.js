import { Outlet, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './index.css';

import b1 from './img/carousel-1.jpg';
import b2 from './img/carousel-2.jpg';
import b3 from './img/property-3.jpg';
import b4 from './img/call-to-action.jpg'

import apartment from "./img/icon-apartment.png";
import villa from  "./img/icon-apartment.png";
import home from "./img/icon-apartment.png";
import office from  "./img/icon-apartment.png";
import building from  "./img/icon-apartment.png";
import townhouse from  "./img/icon-apartment.png";
import shop from  "./img/icon-apartment.png";
import garage from  "./img/icon-apartment.png";


import b5 from './img/property-1.jpg';
import b6 from './img/property-2.jpg';
import b7 from'./img/property-3.jpg';
import b8 from './img/property-4.jpg';
import b9 from './img/property-5.jpg';
import b10 from './img/property-6.jpg';


import c2 from './img/team-1.jpg';
import c3 from './img/team-2.jpg';
import c4 from './img/team-3.jpg';
import c5 from './img/team-4.jpg';
import b15 from "./img/testimonial-1.jpg";
import b16 from "./img/testimonial-2.jpg";
import b17 from "./img/testimonial-3.jpg";

const propertyData = [
  { title: "Apartment",p:"123 Properties", img: apartment },
  { title: "Villa",p:"123 Properties", img: villa },
  { title: "Home",p:"123 Properties", img: home },
  { title: "Office",p:"123 Properties", img: office },
  { title: "Building",p:"123 Properties", img: building },
  { title: "Townhouse",p:"123 Properties", img: townhouse },
  { title: "Shop",p:"123 Properties", img: shop },
  { title: "Garage",p:"123 Properties", img: garage },
];

const properties = [
  {
    img: b5,
    tag: "For Sell",
    type: "Apartment",
    price: "$12,345",
    title: "Golden Urban House For Sell",
    location: "123 Street, New York, USA",
    sqft: "1000 Sqft",
    bed: "3 Bed",
    bath: "2 Bath",
  },
  {
    img: b6,
    tag: "For Rent",
    type: "Villa",
    price: "$12,345",
    title: "Golden Urban House For Sell",
    location: "123 Street, New York, USA",
    sqft: "1000 Sqft",
    bed: "3 Bed",
    bath: "2 Bath",
  },
  {
    img:b7,
    tag: "For Sell",
    type: "Office",
    price: "$12,345",
    title: "Golden Urban House For Sell",
    location: "123 Street, New York, USA",
    sqft: "1000 Sqft",
    bed: "3 Bed",
    bath: "2 Bath",
  },
  {
    img: b8,
    tag: "For Rent",
    type: "Building",
    price: "$12,345",
    title: "Golden Urban House For Sell",
    location: "123 Street, New York, USA",
    sqft: "1000 Sqft",
    bed: "3 Bed",
    bath: "2 Bath",
  },
  {
    img: b9,
    tag: "For Sell",
    type: "Home",
    price: "$12,345",
    title: "Golden Urban House For Sell",
    location: "123 Street, New York, USA",
    sqft: "1000 Sqft",
    bed: "3 Bed",
    bath: "2 Bath",
  },
  {
    img: b10,
    tag: "For Rent",
    type: "Shop",
    price: "$12,345",
    title: "Golden Urban House For Sell",
    location: "123 Street, New York, USA",
    sqft: "1000 Sqft",
    bed: "3 Bed",
    bath: "2 Bath",
  },
];


const Home = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className="home">
        <div className="leftside-1">
          <h2>
            Find A <span className="text-success">Perfect Home</span> <br />
            To Live With Your Family.
          </h2>
        </div>
        <Link className="rightside-1">
          <img src={b1} alt="Home" />
        </Link>
      </div>

      <div className="main">
        <div className="leftside-2">
          <p>
            Vero elitr justo lorem ipsum dolor at set stet sit diam no kasd rebum</p>
            <p>ipsum et diam justo clita.
          </p>
          <button className="btn btn-success" id="get">Get Started</button>
        </div>

        <Link className="rightside-2">
          <img src={b2} alt="Property" />
        </Link>
      </div>

      {/* PROPERTY SEARCH BAR */}
      <div className="search-bar-bg">
        <div className="container">
          <div className="search-bar-box">
            <div className="row g-2 align-items-center">

              <div className="col-md-3">
                <input className="form-control" placeholder="Search Keyword" />
              </div>

              <div className="col-md-3">
                <select className="form-select">
                  <option>Property Type</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                </select>
              </div>

              <div className="col-md-3">
                <select className="form-select">
                  <option>Location</option>
                  <option>Chennai</option>
                  <option>Trichy</option>
                </select>
              </div>

              <div className="col-md-3">
                <button className="btn btn-dark w-100">Search</button>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* PROPERTY TYPES */}
      <div className="property-types-section">
        <div className="container">
          <h2 className="text-center fw-bold mb-3">Property Types</h2>
          <p className="text-center text-muted mb-5">
            Eirmod sed ipsum dolor sit rebum labore magna erat.
          </p>

          <div className="row g-4">
            {propertyData.map((item, index) => (
              <div className="col-lg-3 col-sm-6" key={index}>
                <div className="property-card1 text-center">
                  <div className="icon-img">
                    <img src={item.img} />
                  </div>
                  <h6 className="mt-3">{item.title}</h6>
                  <p className="text-muted">{item.p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      
  {/* PERFECT PROPERTY #1 */}
    <div className="hero-section">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT IMAGE */}
          <div className="col-lg-6">
            <div className="hero-img-box">
              <img src={b3} alt="Property" />
            </div>
          </div>

          <div className="col-lg-6">
            <div className="hero-content">
              <h1>#1 Place To Find <br/> The Perfect Property</h1>
              <p>  Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit.
                Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit.</p>
              <ul>
                <li>Tempor erat elitr rebum at clita</li>
                <li>Aliqu diam amet diam et eos</li>
                <li>Clita duo justo magna dolore erat amet</li>
              </ul>
              <button className="btn btn-success px-8 py-9">Read More</button>
            </div>
          </div>
        </div>
      </div>
    </div>

     {/* PROPERTY LISTING */}

    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-md-6">
          <h2 className="fw-bold">Property Listing</h2>
          <p className="text-muted">
            Eirmod sed ipsum dolor sit rebum labore magna erat.
          </p>
        </div>
        <div className="col-md-6 text-md-end">
          <button className="btn btn-success me-2">Featured</button>
          <button className="btn btn-outline-secondary me-2">For Sell</button>
          <button className="btn btn-outline-secondary">For Rent</button>
        </div>
      </div>

      <div className="row g-4">
        {properties.map((item) => (
          <div className="col-lg-4 col-md-6" >
            <div className="property-card">
              <div className="property-img">
                <img src={item.img} alt="" />
                <span className="tag">{item.tag}</span>
                  <span className="type">{item.type}</span>
              </div>

              <div className="property-body">
                <h5 className="price">{item.price}</h5>
                <h6>{item.title}</h6>
                <p className="location"><i class="fa-solid fa-location-dot"></i>{item.location}</p>

                <div className="property-info">
                  <span><i class="fa-solid fa-ruler-combined"></i>{item.sqft}</span>
                  <span><i class="fa-solid fa-bed"></i>{item.bed}</span>
                  <span><i class="fa-solid fa-bath"></i>{item.bath}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* CONTACT*/}

    <div className="contact-agent-section">
      <div className="container">
        <div className="row align-items-center g-4">

          {/* IMAGE */}
          <div className="col-lg-5">
            <div className="agent-img">
              <img src={b4} alt="Agent"/>
            </div>
          </div>

          {/* CONTENT */}
          <div className="col-lg-7">
            <h2 className="agent-title">
              Contact With Our <br/>Certified Agent
            </h2>

            <p className="agent-text">
              Eirmod sed ipsum dolor sit rebum magna erat. Tempor
              lorem kasd vero ipsum sit diam justo sed vero dolor duo.</p>

            <div className="agent-buttons">
              <button className="btn btn-success">
                <i className="bi bi-telephone-fill"></i> Make A Call
              </button>

              <button className="btn btn-dark">
                <i className="bi bi-calendar-event"></i> Get Appointment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>


    {/* property agents */}

<div className="text-center mb-5 mt-5">
          <h2 className="fw-bold">Property Agents</h2>
          <p className="text-muted">
            Eirmod sed ipsum dolor sit rebum labore magna erat. Tempor
            ut dolore lorem kasd vero ipsum sit eirmod sit.
          </p>
        </div>

<div class="container py-5">
  <div class="row g-4">

    {/* Card 1 */}
    <div class="col-lg-3 col-md-6">
      <div class="card team-card">
        <img src={c2} class="team-img"></img>
        <div class="agent-social">
          <a><i class="fa-brands fa-facebook"></i></a>
          <a><i class="fa-brands fa-twitter"></i></a>
           <a><i class="fa-brands fa-youtube"></i></a>
        </div>
        <div class="card-body team-body">
          <h5 class="team-name">Full Name</h5>
          <p class="team-role">Designation</p>
        </div>
      </div>
    </div>

    {/* Card 2 */}
    <div class="col-lg-3 col-md-6">
      <div class="card team-card">
        <img src={c3} class="team-img"></img>
        <div class="agent-social">
          <a><i class="fa-brands fa-facebook"></i></a>
          <a><i class="fa-brands fa-twitter"></i></a>
          <a><i class="fa-brands fa-youtube"></i></a>
        </div>
        <div class="card-body team-body">
          <h5 class="team-name">Full Name</h5>
          <p class="team-role">Designation</p>
        </div>
      </div>
    </div>

    {/*Card 3 */}
    <div class="col-lg-3 col-md-6">
      <div class="card team-card">
        <img src={c4} class="team-img"></img>
        <div class="agent-social">
          <a><i class="fa-brands fa-facebook"></i></a>
          <a><i class="fa-brands fa-twitter"></i></a>
          <a><i class="fa-brands fa-youtube"></i></a>
        </div>
        <div class="card-body team-body">
          <h5 class="team-name">Full Name</h5>
          <p class="team-role">Designation</p>
        </div>
      </div>
    </div>

    {/* Card 4  */}
    <div class="col-lg-3 col-md-6">
      <div class="card team-card">
        <img src={c5} class="team-img"></img>
        <div class="agent-social">
          <a><i class="fa-brands fa-facebook"></i></a>
          <a><i class="fa-brands fa-twitter"></i></a>
          <a><i class="fa-brands fa-youtube"></i></a>
        </div>
        <div class="card-body team-body">
          <h5 class="team-name">Full Name</h5>
          <p class="team-role">Designation</p>
        </div>
      </div>
    </div>

  </div>
</div>

  {/* TESTIMONIAL */}
  
   {/* our clints say! */}
<div className='container-our'>
<h1>Our clients Say!</h1>
<p>Eirmod sed ipsum dolor sit rebum labore magna erat. Tempor ut dolore lorem kasd<br></br>
vero ipsum sit eirmod sit. Ipsum diam justo sed rebum vero dolor duo.</p>
</div>
<div class="container py-5">
  <div class="testimonial-wrapper">

    {/* Testimonial 1 */}
    <div class="testimonial-box">
      <p>
      Tempor stet labore dolor clita stet diam amet ipsum dolor duo ipsum rebum stet dolor amet diam stet. Est stet ea lorem amet<br></br>
      est kasd kasd erat eos
      </p>

      <div class="client-info">
        <img src={b15} alt=""></img>
        <div>
          <h4 class="client-name">Client Name</h4>
          <h4 class="client-role">Profession</h4>
        </div>
      </div>
    </div>

    {/*Testimonial 2 */}
    <div class="testimonial-box">
      <p>
      Tempor stet labore dolor clita stet diam amet ipsum dolor duo ipsum rebum stet dolor amet diam stet. Est stet ea lorem amet<br></br>
      est kasd kasd erat eos
      </p>

      <div class="client-info">
        <img src={b16} alt=""></img>
        <div>
          <h4 class="client-name">Client Name</h4>
          <h4 class="client-role">Profession</h4>
        </div>
      </div>
    </div>
    <br></br>

    {/*Testimonial 3 */}
    <div class="testimonial-box mb-0">
      <p>
      Tempor stet labore dolor clita stet diam amet ipsum dolor duo ipsum rebum stet dolor amet diam stet. Est stet ea lorem amet<br></br>
      est kasd kasd erat eos
      </p>

      <div class="client-info">
        <img src={b17} alt=""></img>
        <div>
          <h4 class="client-name">Client Name</h4>
          <h4 class="client-role">Profession</h4>
        </div>
      </div>
    </div>
  </div>
  </div>

      {/* FOOTER */}

<footer className="footer">
      <div className="container">
        <div className="row gy-5">

          {/* Get In Touch */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-title">Get In Touch</h5>
            <p> 123 Street, New York, USA</p>
            <p>+012 345 67890</p>
            <p> info@example.com</p>

            <div className="social-icons">
              <a><i class="fa-brands fa-facebook"></i></a>
              <a><i class="fa-brands fa-twitter"></i></a>
              <a><i class="fa-brands fa-telegram"></i></a>
              <a><i class="fa-brands fa-youtube"></i></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Our Services</li>
              <li>Privacy Policy</li>
              <li>Terms & Condition</li>
            </ul>
          </div>

          {/* Photo Gallery */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-title">Photo Gallery</h5>
            <div className="gallery">
              <img src={b5} alt="" />
              <img src={b6} alt="" />
              <img src={b7} alt="" />
              <img src={b8} alt="" />
              <img src={b9} alt="" />
              <img src={b10} alt="" />
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-title">Newsletter</h5>
            <p>
              Dolor amet sit justo amet elitr clita ipsum elitr est.
            </p>

            <div className="newsletter">
              <input type="email" placeholder="Your email" />
              <button>SignUp</button>
            </div>
          </div>
        </div>
        <hr/>
        <div className="footer-bottom">
          <p>© Your Site Name, All Right Reserved. Designed By HTML Codex</p>
          <div className="bottom-links">
            <span>Home</span>
            <span>Cookies</span>
            <span>Help</span>
            <span>FAQs</span>
          </div>
        </div>
      </div>
    </footer>
    <Outlet />
    </>
  );
};
export default Home;