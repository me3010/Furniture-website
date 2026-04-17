import React from 'react'

const Nofound = () => {
  return (
    <div className="   justify-content-center  d-flex  mt-5    align-items-end  text-center   z-3  ">
      <lottie-player
        src="https://lottie.host/555f71ac-38c0-4f04-9ae9-2a91663272ec/PQ8zXSH7kp.json" 
         speed="1"
        style={{ width: "700px", height: "600px" }}
        loop
        autoplay
        className =" d-inline-block  mt-5  "
      ></lottie-player>
 
    </div>
  )
}

export default  React.memo(Nofound)