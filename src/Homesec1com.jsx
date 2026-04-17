import React from 'react'


const Homesec1com = ({h,b,s}) => {
  return (
  <div className='   row row-cols-1  g-5  row-cols-lg-2  row-cols-md-2 q        m-auto      px-4 py-4'>
            <div className="col     ">
              <h1 className='fs-1 fw-bolder mb-5  text-capitalize  ww4 ' >{h} </h1> 
              <p className='fs-5 mb-4'> {b}</p>
          <button className="custom-btn btn-11 px-4 py-2 fs-5  rounded-5   "><span>Read More</span></button>
            </div>
              <div className="col            ">
              <img src={s} alt=""   className="   d-block  rounded-5 w-100 h-100"   />
              
            </div>
            
        </div>
        
  )
}

export default React.memo( Homesec1com) 