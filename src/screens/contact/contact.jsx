import React from 'react'
import { Link } from 'react-router-dom'
const ContactScreen = () => {
  return (
    <div>
      <h1>Contact Screen</h1>
      <Link to='/'><button>Home Screen</button></Link>
      <Link to='/about'><button>About Screen</button></Link>
    </div>
  )
}

export default ContactScreen;