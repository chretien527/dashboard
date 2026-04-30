import { BrowserRouter as Router,Routes,Route,Link } from "react-router-dom"

function Navbar(){
    return(
        <div>
            <img src="/logo.png" alt="logo" />
            <Router>
                <nav>
                    <Link to="/">HOME</Link>
                    <Link to="/menu">MENU</Link>
                    <Link to='/about'>ABOUT</Link>
                    <Link to='/offers'>OFFERS</Link>
                    <Link to='/reservation'>RESERVATION</Link>
                    <Link to="/blog">BLOG</Link>
                    <Link to='/contact'>CONTACT</Link>
                </nav>
            </Router>
            <button>ORDER NOW</button>
            <img src="/play.png" alt="" />
        </div>
    );
}

return Navbar;