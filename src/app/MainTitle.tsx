"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

const MainTitle = () => {
    const [isMounted, setIsMounted] = useState(false);
    const [opacity, setOpacity] = useState(0);



    useEffect(() => {
      setIsMounted(true);
      setTimeout(() => {
        setOpacity(1);
      }, 100);
    }, []);
    

    return (
      <div className="h-screen  flex justify-center items-center">
          <div className="grid md:grid-cols-2 w-screen	">
            <div className={opacity ? "opacity-100 transition-all ease-in duration-700 sm:order-1 order-2 text-center md:text-left" : "opacity-0 mt-5 transition-all ease-in duration-700 sm:order-1 order-2 text-center md:text-left"}>
              <div className="flex flex-col justify-center h-full px-5 sm:pl-20">
                <p className="text-lg md:text-2xl text-special mb-2 md:mb-3">George Cosmin Taschina</p>
                <p className="text-md md:text-xl text-special mb-4 md:mb-6 opacity-80">Senior Software Engineer | +7 Years of Experience</p>
                <h1 className="text-2xl md:text-7xl font-bold text-special">Transforming Ideas Into Reality</h1>
                <h4 className="mt-2 md:mt-9 text-md md:text-xl text-special">Building Robust & Scalable Web Solutions Tailored for YOU.</h4>
                <div className="flex gap-6 mt-6 md:mt-8 justify-center md:justify-start items-center">
                  <a href="mailto:g.taschina@georgetaschina.com" className="text-special hover:opacity-70 transition-opacity flex items-center gap-2" aria-label="Email">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                    </svg>
                  </a>
                  <a href="https://www.linkedin.com/in/george-taschina/" target="_blank" rel="noopener noreferrer" className="text-special hover:opacity-70 transition-opacity" aria-label="LinkedIn">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a href="https://github.com/george-taschina" target="_blank" rel="noopener noreferrer" className="text-special hover:opacity-70 transition-opacity" aria-label="GitHub">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <div className="md:block hidden sm:order-1 order-2">
              <Image src="/main_title.webp" alt="hero" priority id="main_image" width={1200} height={1560} className={opacity ? "opacity-100 transition-all ease-in duration-700 absolute right-0 top-0 z-10	" : "opacity-0 mt-5 transition-all ease-in duration-700 absolute right-0 top-0 z-10	"}  style={{height: "130%"}}/>
            </div>
            <div className="md:hidden block sm:order-2 order-1">
              <Image src="/main_title_responsive.webp" alt="hero" priority id="main_image" width={900} height={900} className={opacity ? "opacity-100 w-full transition-all ease-in duration-700" : "opacity-0 mt-5 w-full transition-all ease-in duration-700"} />
             </div>
          </div>
      </div>
    );
  }
  
  export default MainTitle;