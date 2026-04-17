import React from 'react'

const Homesec2com = ({a,x,h,b }) => {
  return (
    <div className="col ">
    <div className="card rounded-4  ww border border-2 border-black   text-light     ">
      <div className={` card-body   text-center   pb-4  pt-4 ${ a} `}>
      <i className= {`  bg-light   ww4  g p-2 fs-4 d-inline-block ww2 ${ x}`} ></i> 
        <h5 className="card-title mt-3   fw-bold"> {h}</h5>
        <p className="card-text mt-4">{b}</p>
       </div>
    </div>
  </div>
  ) 
}

export default React.memo(Homesec2com)  