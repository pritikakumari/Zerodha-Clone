import React from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container mt-5 pt-5">
      <div className="row align-items-center">
        
        {/* Text Section */}
        <div className="col-6 p-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>

          <div>
            <a href={learnMore} className="ms-1">
              Learn More
            </a>
          </div>
        </div>

        {/* Image Section */}
        <div className="col-6">
          <img src={imageURL} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;