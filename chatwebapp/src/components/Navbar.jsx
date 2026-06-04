import React from 'react'
import './navbar.css'
import { useSelector } from 'react-redux'

function Navbar() {
    const room = useSelector((state) => state.user.room);

    return (
        <div className="navbar">
            <nav className="navbar">
                <h1>{room}</h1>
            </nav>
            
        </div>

    )
}

export default Navbar