import React from 'react'
import { useDispatch, useSelector} from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { removeUser } from '../utils/userSlice';

const Navbar = () => {
    const user = useSelector((store) => store.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    if(!user) {
        // return null;
        navigate('/login-signup');
    }
    const handleLogout = () => {
        localStorage.removeItem('token');
        dispatch(removeUser());
        navigate('/login-signup');
    }
  return (
    <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-1">
    <div className="tooltip tooltip-bottom" data-tip="Go to homepage">
      <Link to="/dashboard" className="btn btn-ghost text-xl">TeamFlow</Link>
    </div>
  </div>
  <div className="flex gap-2">
    <input type="text" placeholder="Search" className="input w-24 md:w-auto" />
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>
      </div>
      <ul
        
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <a className="justify-between">
            {user?.name}
          </a>
        </li>
        <li><a>Settings</a></li>
        <li><button onClick={handleLogout}>Logout</button></li>
      </ul>
    </div>
  </div>
</div>
  )
}

export default Navbar