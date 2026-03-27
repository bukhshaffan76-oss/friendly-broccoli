import React from 'react'
import { Link } from 'react-router-dom'

const Services = () => {
  return (
    <div>
      <h1>Services Screen</h1>
      <Link to='/'><button>Home Screen</button></Link>
      <Link to='/about'><button>About Screen</button></Link>
      <Link to='/contact'><button>Contact Screen</button></Link>
    </div>
  )
}

export default Services
