import React, { useEffect, useRef } from 'react'
import { Carousel } from 'bootstrap'
import laptop from "../assets/Floatimg/floatLaptop.jpg";
import mobile from "../assets/Floatimg/floatMobile.jpg";
import tv from "../assets/Floatimg/floatTv.webp";

const FloatImg = () => {
    const carouselRef=useRef(null)
    useEffect(()=>{
        if(carouselRef.current){
            const carousel = new Carousel(carouselRef.current,{
              interval:3000,
              ride:'carousel',
              pause:'hover',
              touch: true
            })
          return ()=> carousel.dispose();
        }
    },[])

    const slides = [
        {
        img: laptop,
        title: "Laptop's Shop",
        desc: "Find the latest laptops at unbeatable prices for work, gaming, and everyday use.",
        },
        {
        img: mobile,
        title: "Mobile's Shop",
        desc: "Discover top smartphones with advanced features and great offers.",
        },
        {
        img: tv,
        title: "TV Shop",
        desc: "Upgrade your home entertainment with our latest collection of smart TVs.",
        },
    ];

  return (
    <div
      id="floatCarousel"
      ref={carouselRef}
      className="carousel slide carousel-fade mb-4"
      data-bs-ride="carousel"
    >
    {/* Indicators */}
      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            data-bs-target="#floatCarousel"
            data-bs-slide-to={index}
            className={index === 0 ? "active" : ""}
            aria-current={index === 0 ? "true" : undefined}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
      {/* Slides */}
      <div className="carousel-inner text-center">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`carousel-item ${index === 0 ? "active" : ""}`}
          >
            <img
              src={slide.img}
              alt={slide.title}
              className="d-block w-100 carousel-fixed-img "
              style={{ height: "250px", objectFit: "cover" }} // Control image size
            />
            <div className="carousel-caption">
              <h4>{slide.title}</h4>
              <p className="small">{slide.desc}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#floatCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#floatCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  )
}

export default FloatImg