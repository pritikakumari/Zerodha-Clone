import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";
import Navbar from "../Navbar";
import Footer from "../Footer";
function ProductPage(){
    return(
        <>
            <Hero/>
            <LeftSection 
            imageURL="./image/kite.png" 
            productName="kite" 
            productDescription="Our ultra-fast flagshing trading platfrom with streaming
            market data, advanced charts, an elegant UI, and more. Enjoy the kite experience seamlessly 
            on your Android and iOs device." 
            tryDemo=""
            learnMore="" 
            googlePlay="" 
            appStore=""
            />
             <RightSection 
             imageURL="./image/coin.png" 
            productName="Coin" 
            productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments
            with in-depth reports and visualisations." 
            learnMore="" 
             />
            <LeftSection 
            imageURL="./image/console.png" 
            productName="Console" 
            productDescription="Buy direct mutual funds online, commission-free, delivered directly to
            Your Demat account. Enjoy the investement experience on your Android and iOS devices." 
            tryDemo=""
            learnMore="" 
            googlePlay="" 
            appStore=""
            />
             <RightSection
             imageURL="./image/kiteconnect.png" 
            productName="KiteConnect" 
            productDescription="Bulid powerful trading platfroms and experiences with our super simple 
            HTTP/JSON APIs. If you are a startup, bulid your investments app showcase it to our clientbase."  
            learnMore="" 
             />
            <LeftSection 
            imageURL="./image/varsity.png" 
            productName="Varsity mobile" 
            productDescription="An easy to grasp, collection of stock market
            lesson with in-depth converage and illustrations. Content is broken down 
            into bite-size cards to help you learn on the go" 
            tryDemo=""
            learnMore="" 
            googlePlay="" 
            appStore=""
            />

            <p className="text-center mt-5 mb-5"> 
                Want to know more about technology stack? Check out the Zerodha, tech blog.
            </p>
            
            <Universe/>
        </>
    );
}

export default ProductPage; 