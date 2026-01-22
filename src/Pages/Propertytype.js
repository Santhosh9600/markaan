import b1 from './img/carousel-1.jpg';
import b5 from './img/property-1.jpg';
import b6 from './img/property-2.jpg';
import b7 from'./img/property-3.jpg';
import b8 from './img/property-4.jpg';
import b9 from './img/property-5.jpg';
import b10 from './img/property-6.jpg';
import apartment from "./img/icon-apartment.png";
import villa from  "./img/icon-apartment.png";
import home from "./img/icon-apartment.png";
import office from  "./img/icon-apartment.png";
import building from  "./img/icon-apartment.png";
import townhouse from  "./img/icon-apartment.png";
import shop from  "./img/icon-apartment.png";
import garage from  "./img/icon-apartment.png";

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
const Propertytype=()=>
{
    return(
        <>
        <div className='title'>
            <h1>Propertytype</h1>
            <br/>
            <br/>
            </div>
        <div className='aboutpage'>
            <h2><span>Home</span>/<span>Pages</span>/Propertytype</h2>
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
export default Propertytype;