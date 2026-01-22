import b1 from './img/carousel-1.jpg';
import b4 from './img/call-to-action.jpg';
import b5 from './img/property-1.jpg';
import b6 from './img/property-2.jpg';
import b7 from'./img/property-3.jpg';
import b8 from './img/property-4.jpg';
import b9 from './img/property-5.jpg';
import b10 from './img/property-6.jpg';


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

const Propertylist=()=>
{
    return(
        <>
        <div className='title'>
            <h1>Propertylist</h1>
            <br/>
            <br/>
            </div>
        <div className='aboutpage'>
            <h2><span>Home</span>/<span>Pages</span>/Propertylist</h2>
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
export default Propertylist;