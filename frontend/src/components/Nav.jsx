import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../contexts/AuthContext';

export default function Nav() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar bg-base-100 shadow-md">
      <div className="navbar-start">
        <Link to="/" className="btn btn-ghost normal-case text-xl flex items-center">
          <img src="/logo.svg" alt="Vibe Delivery" className="h-8 w-auto mr-3" />
          <span>Vibe Delivery</span>
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><a href="#hero">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#how">How it Works</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><Link to="/create-parcel">Create Parcel</Link></li>
        </ul>
      </div>

      <div className="navbar-end">
        <ThemeToggle />
        {user ? (
          <div className="btn-group ml-2">
            <button className="btn btn-ghost">{user.name}</button>
            <button onClick={logout} className="btn btn-ghost">Logout</button>
          </div>
        ) : (
          <>
            <Link to="/register" className="btn btn-ghost ml-2">Register</Link>
            <Link to="/login" className="btn btn-primary ml-2">Sign in</Link>
          </>
        )}
      </div>
    </nav>
  );
}
