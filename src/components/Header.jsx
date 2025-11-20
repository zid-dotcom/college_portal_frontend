import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { PiStudent } from "react-icons/pi";
import { Link } from 'react-router-dom';

function Header() {
  return (
   <>


     <Navbar className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">
                <PiStudent size={30} />
            
          
            Student Portal
          </Navbar.Brand>
          <Link className='btn  btn-outline-primary ' to={'/teachers'}>View Teachers</Link>
        </Container>

      </Navbar>
   </>
  )
}

export default Header
