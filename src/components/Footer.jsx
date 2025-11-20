import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
   <>
   <div className="  p-3  border border-3 shadow " >

    <div className="row ">
      <div className="col">
        <h2>student portal 2025</h2>
        <p style={{textAlign:'justify'}}>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur eum sit dicta officiis dolores sed voluptatibus vero, est sunt nobis enim odit alias totam ipsum voluptas nesciunt a autem et!
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel at dolor et nemo distinctio fugit non nulla corporis, deserunt magni ex quas cumque. Hic provident consequuntur iure. Voluptates, rerum aut.
        </p>

      </div>
      
      <div className="col">
        <h2 className='text-center'>Links</h2>
        
        <div className="d-flex flex-column justify-content-around">
          <Link className='text-center' to={'/'}>Landing</Link>
          <Link  className='text-center' to={'/students'}>studentlist</Link>


        </div>


      </div>
      <div className="col">
        <h2>Feedbacks</h2>
        <textarea className='form-control my-3' name="" id=""></textarea>
        <button className='btn btn-success'>Send</button>


      </div>
    </div>
    <h6 className='text-center'>
      portal 2025 copyrights reserved
    </h6>

   </div>
   
   </>
  )
}

export default Footer
