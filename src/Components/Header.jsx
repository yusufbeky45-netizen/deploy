import React from 'react';
import pizza from '../assets/pizzashop.png';
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div>
      <nav className='bg-black'>
        <div className='max-w-[100%] w-[85%] m-auto flex justify-between'>
            <img src={pizza} alt="Pizza Shop Logo" />
            <ul className='flex items-center gap-[35px]'>
                <li><Link className='text-white' to={'/'}>Home</Link></li>
                <li><Link className='text-white' to={"/About"}>About</Link></li>
                <li className='text-white'>Events</li>
                <li className='text-white'>About us</li>
            </ul>
            <button className='text-white bg-gradient-to-r from-orange-500 to-yellow-400 '>Log in</button>
            <h1>salo</h1>
        </div>
      </nav>
    </div>
  );
};

export default Header;