import React from 'react';

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">
          We pioneered the discount broking model in India <br />
          Now, we are breaking ground with our technology.
        </h1>
      </div>

      <div className="row p-5 border-top mt-5 text-muted  " style={{lineheight: "1.8", fontSize:"1.2en"}}>
        <div className="col-6 p-5">
          <p>
            We kick-started operations on the 15th of August, 2010 with the goal
            of breaking all barriers that traders and investors face in India in
            terms of cost, support, and technology.We named the Company Zerodha, 
            a combination of Zero and "Rodha", the sanskrit word for barriers
          </p>

          <p>
            Today, our disruptive pricing models and in-house technology have
            made us the biggest stock broker in India.
            </p> 

            <p>Over 1+ Crore clients place millions of orders every day through our powerful ecosystem of
            investment Platform, contributing over 15% of all indian retail
            trading volumes
            </p>
        </div>
        <div className="col-6 p-5">
            <p>In addtion, we run a number of popular open Online
                education and community initiatives to empower retail 
                traders and investors.
            </p>
            <p>
                <a href='' style={{textDecoration: "none"}}>Rainmatter</a>, our fintech fund and incubator, has invested in 
                serveral fintech startups with the goal of growing the indian 
                capital markets
            </p>
            <p>
                And yet, we are always up to something new everyday.
                catch up on the latest Updates on our blog or see what 
                the media is saying about us
            </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;