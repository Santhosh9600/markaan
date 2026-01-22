import React  from "react";
import { Link } from "react-router-dom";

const Error=()=>
{
    return(
      <div className="notfound-wrapper">
      <div className="container text-center">
        <h1 className="error-code">404</h1>
        <h2 className="error-title">Page Not Found</h2>
        <p className="error-text">Sorry, the page can't reload please try again</p>

        <Link to="/" className="btn btn-success px-4 py-2">Go Back Home</Link>
      </div>
    </div>
    )
}
export default Error;






    
 
