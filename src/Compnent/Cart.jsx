import React from "react";

const Cart = ({ cart, setCart }) => {

  const increase = (index) => {
    const newCart = [...cart];
    newCart[index].qty += 1;
    setCart(newCart);
  };

  const decrease = (index) => {
    const newCart = [...cart];

    if (newCart[index].qty > 1) {
      newCart[index].qty -= 1;
    } else {
      newCart.splice(index, 1);
    }

    setCart(newCart);
  };

  const removeItem = (id) => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="pt-5 pb-5   p">
      <div className="row m-auto justify-content-start align-items-start pt-5 mt-4 pb-5 g-4" style={{ width: "90%" }}>

        <div className="col-12 d-md-none d-lg-none">
            <div className="card rounded-4">
            <div className="card-body     ww4 rounded-4">
              <h5 className="card-title">Your Shopping Bag</h5>
              <hr />
              <p className="card-text  text-warning  ">Total Price :</p>
              <p className="fs-4">${totalPrice}.00</p>
            </div>
          </div>
        </div>

        <div className="col-lg-7 col-xl-7 col-md-8 col-12" style={{ perspective: "10000px" }}>
          {cart.length === 0 ? (
            <div className="card pb-5  hov position-relative e1" style={{ transition: "transform 0.3s ease", transformStyle: "preserve-3d",  }}>
              <div className="card-body  ww4 rounded-4">
                <h5 className="card-title">No Items are added to Cart</h5>
              </div>
            </div>
          ) : (
            cart.map((item, index) => (
              <div className="card mb-3  " key={item.id}>
                <div className="row g-0">
                  <div className="col-md-4 col-12 position-relative">
                    <button className="btn  ww4 fs-2 pt-0 d-block d-lg-none d-md-none position-absolute z-3 end-0 top-0" onClick={() => removeItem(item.id)}>x</button>
                    <img className="rounded-1 w-100 w-md-auto" src={item.image} alt="" style={{ width: "160px", height: "180px" }} />
                  </div>
                  <div className="col-md-8">
                    <div className="card-body text-light ">
                      <div className="d-flex justify-content-lg-between justify-content-md-between justify-content-center pb-2">
                        <h4 className="card-title pt-4 ww4">{item.name}</h4>
                        <button className="btn fs-2 pt-0 d-none d-lg-block d-md-block" onClick={() => removeItem(item.id)}>x</button>
                      </div>
                      <div className="d-lg-flex text-center d-md-flex justify-content-lg-between justify-content-md-between mt-4">
                        <p className="card-text fs-4 text-warning">
                          {item.price}.00$ × {item.qty}  <span className="ms-4  ww4">{item.price * item.qty }$.00</span>
                        </p>
                        <div className="d-flex align-items-center justify-content-center">
                          <div className="btn-group me-2">
                            <button className="btn btn-outline-warning" onClick={() => decrease(index)}>-</button>
                            <button className="btn btn-outline-warning">{item.qty}</button>
                            <button className="btn btn-outline-warning" onClick={() => increase(index)}>+</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="col-lg-4 col-xl-4 col-md-4 col-12 d-none d-lg-block d-md-block" style={{ display: "flex", flexDirection: "column", justifyContent: "flex-start" }}>
          <div className="card rounded-4">
            <div className="card-body     ww4 rounded-4">
              <h5 className="card-title">Your Shopping Bag</h5>
              <hr />
              <p className="card-text  text-warning  ">Total Price :</p>
              <p className="fs-4">${totalPrice}.00</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default React.memo(Cart);
