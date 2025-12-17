import {Link} from "react-router-dom";
import './Navbar.css'

function Navbar() {
    return (
        <nav className="nav">
            <div className="nav-logo">e-shop</div>
            <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/products"> Products </Link>
            <Link to="/cart"> Cart </Link>
            <Link to="/contact"> Contact Us</Link>
            <Link to="/login">Login</Link>
            <Link to="/add-product">Add Product</Link>
            </div>
        </nav>
    )
}
export default Navbar