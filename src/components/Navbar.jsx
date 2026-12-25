// File Purpose: Reusable UI component: Navbar.
import { useSelector,useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { logout } from "../app/features/authSlice.js"


const Navbar = () => {
  const { user } = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const navigate = useNavigate()
  const { isAuthenticated, logout: auth0Logout } = useAuth0();

  const logoutUser = () => {
    localStorage.removeItem("token")
    navigate('/')
    dispatch(logout())

    // Also end the Auth0 session, or the user would be signed back in
    if (isAuthenticated) {
      auth0Logout({ logoutParams: { returnTo: window.location.origin } })
    }
  }

  return (
    <div className="shadow bg-white">
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-4 py-3.5
      text-slate-800 transition-all ">
        <Link to='/'>
        {/* <img src="/logo.svg" alt="logo" className="h-11 w-auto" /> */}
        
        {/* <img src="/Logo1.png" alt="logo" className="h-11 w-auto" /> */}
        <img src="/Logo1.png" alt="logo" className="h-24 sm:h-28 md:h-32 lg:h-36 xl:h-40 2xl:h-44 w-auto" />


        </Link>
        <div className="flex items-center gap-4 text-sm">
          
          <p className="max-sm:hidden">Hi, {user?.name}</p>
          <button
            onClick={logoutUser}
            className="bg-white hover:bg-slate-50 border border-gray-300 px-7 py-1.5 rounded-full active:scale-95 transition-all"
              >
              Logout
            </button>
        </div>
      </nav>
      
    </div>
  );
}

export default Navbar;
