import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Shopsec1 from './Compnent/Shopsec1'
import Allprodinfo from './Compnent/Allprodinfo'
import Bedroom from './Compnent/Bedroom'
import { useNavigate } from 'react-router-dom'

const Showpro = ({ addq }) => {
  const x= useNavigate()
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [num, setNum] = useState(1)
  const [tab, setTab] = useState('desc')

   useEffect(() => {
    const foundProduct = Allprodinfo.find(p => p.id === Number(id))
    if (foundProduct) {
      setProduct(foundProduct)
      setNum(1)
      setTab('desc')
      window.scrollTo(0, 0)
     }
     
     else{
      x("*")
     }
  }, [id,x])
 
  if (!product) {
    return <h2 className="text-center mt-5">Product Not Found</h2>
  }

   const relatedProducts = Allprodinfo.filter(item => {
    return (
      item.cat.trim().toLowerCase() === product.cat.trim().toLowerCase() && 
      item.id !== product.id
    )
  }) 

  const handleAdd = () => {
    addq({
      id: product.id,
      name: product.x,
      price: product.c,
      image: product.a,
      cat: product.cat,
      qty: num
    })
    if (window.showGlobalToast) window.showGlobalToast("Added Successfully!")
  }

  return (
    <>
      <Shopsec1 x={product.x} />

      <div className="   py-5">
        <div className="row gx-5 container m-auto text-light   row-cols-1 row-cols-md-2">
          <div className="col   p-0 text-center">
            <img src={product.a} alt={product.x} className=" img-fluid rounded     " style={{ height:"450px ",   }} />
          </div>

          <div className="col  mt-5 p-0 text-black">
            <h1  className='ww4'>{product.x}</h1>
            <div className="my-4">
              {[...Array(5)].map((_, i) => (
                <i key={i} className="bi bi-star-fill me-1 text-warning"></i>
              ))}
              <span className="ms-3    ww4 ">({product.rate} ratings)</span>
            </div>

            <div className="mb-4">
              <h2 className="d-inline-block me-5 text-warning ">${product.c}</h2>
              <span className="  ww4 ">Category: {product.cat}</span>
            </div>

            <p className="my-4" style={{ lineHeight: '1.6' }}>{product.desc}</p>

            <div className="   ">
              <input
                style={{ width: '80px' }}
                className="form-control d-block"
                type="number"
                min="1"
                value={num}
                onChange={e => setNum(Math.max(1, Number(e.target.value)))}
              />
              <button className="btn    text-light  btn-warning px-4 py-2 mt-4  " onClick={handleAdd}>Add to Cart</button>
            </div>
          </div>
        </div>

         <div className="container m-auto p-5 mt-5 border-top text-black">
          <div className="d-flex gap-2 mb-4">
            <button className={`btn  ${tab === "desc" ? "btn-warning" : "btn-outline-warning"}`} onClick={() => setTab("desc")}>Description</button>
            <button className={`btn ${tab === "review" ? "btn-warning" : "btn-outline-warning"}`} onClick={() => setTab("review")}>Reviews ({product.reviews?.length || 0})</button>
          </div>

          <div className="p-4 bg-light rounded  ww4 shadow-sm">
            {tab === "desc" ? (
              <p>{product.description || "No detailed description available."}</p>
            ) : (
              <div>
                {product.reviews?.length > 0 ? product.reviews.map((rev, idx) => (
                  <div key={idx} className="mb-3 border-bottom pb-2">
                    <span className="fw-bold">{rev.name}</span>
                    <div className="text-warning small my-2">Rating: {rev.rating} ★</div>
                    <p className="mb-0">{rev.comment}</p>
                  </div>
                )) : <p>No reviews yet.</p>}
              </div>
            )}
          </div>
        </div>

         <div className="container m-auto p-5 mt-5">
          <h2 className="text-center mb-5 fw-bold  ww4">You Might Also Like</h2>
           <div className="row row-cols-1 row-cols-lg-3 row-cols-md-2  g-4 justify-content-center  "  >
            {relatedProducts.map(item => (
              <div className="col  " key={item.id}>
                <Bedroom
                  id={item.id}
                  a={item.a} 
                  x={item.x}
                  c={item.c}
                  cat={item.cat}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default React.memo(Showpro)