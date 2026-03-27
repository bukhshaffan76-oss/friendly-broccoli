import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div>
      <h1>About Screen</h1>
      <Link to='/'><button>Home Screen</button></Link>
      <Link to='/contact'><button>Contact Screen</button></Link>
    </div>
  )
}

export default About
