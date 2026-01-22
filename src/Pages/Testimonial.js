import b1 from './img/carousel-1.jpg';
import b15 from "./img/testimonial-1.jpg";
import b16 from "./img/testimonial-2.jpg";
import b17 from "./img/testimonial-3.jpg";
import b5 from './img/property-1.jpg';
import b6 from './img/property-2.jpg';
import b7 from'./img/property-3.jpg';
import b8 from './img/property-4.jpg';
import b9 from './img/property-5.jpg';
import b10 from './img/property-6.jpg';
const Testimonial=()=>
{
    return(
        <>
        <div className='title'>
            <h1>Testimonial</h1>
            <br/>
            <br/>
            </div>
        <div className='aboutpage'>
            <h2><span>Home</span>/<span>Pages</span>/Testimonial</h2>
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

      
{/* Testimonial */}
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
      </>
    )
}
export default Testimonial;