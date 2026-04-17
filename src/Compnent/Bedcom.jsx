import React from 'react'
import { NavLink } from 'react-router-dom';
const Bedcom = ({ id, a, x, c,  addToCart ,cat,ln}) => {
  
  const handleAdd = () => {
    addToCart({
      id,
      name: x,
      price: c,
      image: a,
      cat
    });
   };

  return (
    <div className="col " style={{ perspective: "1000px" }}>
      <div
        className="card hov e1 rounded-2 position-relative"
        style={{ transformStyle: "preserve-3d", transition: "transform 0.3s ease" }}
      >
        <div className="d-flex justify-content-end mt-2 position-absolute top-0 w-100 px-3">
           <i className="bi bi-suit-heart-fill text-danger fs-5 ic d-none" style={{ cursor: "pointer" }}></i>
        </div>
  <NavLink to={ln}   >
           <img
            src={a}
            className="card-img-top rounded-2 rounded-bottom-0"
            alt={x}
            height={250}
            style={{ cursor: "pointer" }}
          />
        </NavLink>

        <div className="card-body">
          <h5 className="card-title ww4">{x}</h5>
          <div>
            {[...Array(5)].map((_, i) => (
              <i key={i} className="bi bi-star-fill me-1 ww3"></i>
            ))}
          </div>
          <div className="d-flex  justify-content-between mt-4">
            <h3 className="card-title fs-2 ww4">${c}</h3>
            <button
              className="btn w15 text-white fs-3"
              onClick={() => {
                window.showGlobalToast("Added Successfully!");
                handleAdd();
              }}
            >
              +
            </button>
                            <p className=" ic p-1 ff position-absolute  bottom-0 w-100 start-0 d-none  m-auto rounded-1"></p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(Bedcom);
