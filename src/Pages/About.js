import b1 from './img/carousel-1.jpg';
import b3 from './img/property-3.jpg';
import b4 from './img/call-to-action.jpg';
import c2 from './img/team-1.jpg';
import c3 from './img/team-2.jpg';
import c4 from './img/team-3.jpg';
import c5 from './img/team-4.jpg';
import b5 from './img/property-1.jpg';
import b6 from './img/property-2.jpg';
import b7 from'./img/property-3.jpg';
import b8 from './img/property-4.jpg';
import b9 from './img/property-5.jpg';
import b10 from './img/property-6.jpg';

const About=()=>
{
    return(
        <>
        <div className='title'>
            <h1>About</h1>
            <br/>
            <br/>
            </div>
        <div className='aboutpage'>
            <h2><span>Home</span>/<span>Pages</span>/ About</h2>
            <img src={b1}></img>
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
        </>
    )
}
export default About;