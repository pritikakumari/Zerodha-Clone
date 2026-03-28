import React from "react";

function Universe(){
  
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>Extend your trading and investement experience even further with
            our partner platforms</p>
       

        {/* Image Section */}
        <div className="col-4 p-3 mt-5">
          <img src="./image/smallcaseLogo.png"/>
          <p className="text-small text-muted">Thematic investement platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
            <img src="./image/smallcaseLogo.png"   />
            <p className="small text-muted">Thematic investment platform</p>
        </div>


        <div className="col-4 p-3 mt-5">
          <img src="./image/smallcaseLogo.png"/>
          <p className="text-small text-muted">Thematic investement platform</p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img src="./image/smallcaseLogo.png"/>
          <p className="text-small text-muted">Thematic investement platform</p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img src="./image/smallcaseLogo.png"/>
          <p className="text-small text-muted">Thematic investement platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="./image/smallcaseLogo.png"/>
          <p className="text-small text-muted">Thematic investement platform</p>
        </div>

        <button className="p-2 btn btn-primary fs-5 mb-5" style={{width:"20%", margin:"0 auto"}}> sign up now</button>

        

      </div>
    </div>
  );
}

export default Universe;