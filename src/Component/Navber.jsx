import { Link } from "react-router";

const Navber = () => {
    const menuItem = <>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to='/about'>About</Link></li>
        <li><Link to='/experience'>Experiences</Link></li>
    </>
    return (
        <div className="navbar bg-[#07060DEB] sticky top-0 z-50 shadow-sm">
            <div className="navbar-start max-w-6xl mx-auto">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost text-white lg:hidden">
                        <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={-1}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                       {
                        menuItem
                       }
                    </ul>
                </div>
                       <img src="logo.png" className="h-10 w-10 rounded-full" />
            </div>
            <div className="navbar-center text-white hidden lg:flex">
                <ul className="menu mr-auto menu-horizontal px-1">
                    {
                        menuItem
                    }
                </ul>
            </div>
            <div className="navbar-end" >
                <Link to="/contact" className="btn btn-white btn-sm rounded-full px-5">
                Let's Talk →
                </Link>
            </div>
            
        </div>
    )
}
export default Navber;