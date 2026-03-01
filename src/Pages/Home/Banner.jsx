import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const Banner = () => {
  const [currentSlider, setCurrentSlider] = useState(0);

  const sliders = [
    {
      img: "/assets/food/gourmet_steak_1772122448020.png",
      title: "Gourmet Excellence",
      des: "Taste the pinnacle of culinary art. A perfectly seared ribeye, bursting with rich flavors and succulent juices.",
    },
    {
      img: "/assets/food/artisan_pasta_1772122470717.png",
      title: "Handcrafted Artisan Pasta",
      des: "Indulge in our signature truffle pasta, lovingly made by hand and infused with the essence of authentic Italian traditions.",
    },
    {
      img: "/assets/food/premium_sushi_1772122491199.png",
      title: "Ocean's Finest Symphony",
      des: "Experience the delicate art of premium sushi and sashimi, sourced daily to guarantee unparalleled freshness and taste.",
    },
    {
      img: "/assets/food/rustic_pizza_1772122540461.png",
      title: "Wood-Fired Perfection",
      des: "Savor the charred crust and melting mozzarella of our rustic Neapolitan pizza, crafted with passion and fiery dedication.",
    },
    {
      img: "/assets/food/decadent_dessert_1772122573805.png",
      title: "A Sweet Finale",
      des: "Complete your journey with our signature molten chocolate lava cake, a decadent masterpiece balancing warmth and sweetness.",
    },
  ];
  const prevSlider = () =>
    setCurrentSlider((currentSlider) =>
      currentSlider === 0 ? sliders.length - 1 : currentSlider - 1
    );
  const nextSlider = () =>
    setCurrentSlider((currentSlider) =>
      currentSlider === sliders.length - 1 ? 0 : currentSlider + 1
    );

  useEffect(() => {
    const intervalId = setInterval(() => {
      nextSlider();
    }, 5000);
    return () => clearInterval(intervalId);
  }, []);

  const isSmallScreen = window.innerWidth <= 768;

  return (
    <div
      className="w-full h-60 object-cover  sm:h-96 md:h-[540px] flex flex-col xl:flex-row items-center justify-center gap-5 lg:gap-10 relative bg-cover before:absolute before:bg-black/50 before:inset-0 transform duration-1000 ease-linear  overflow-hidden"
      style={{
        backgroundImage: `url(${currentSlider === 0
          ? sliders[sliders.length - 1].img
          : sliders[currentSlider - 1].img
          })`,
      }}
    >
      {/* arrow */}
      <div className="absolute bottom-1/4 flex gap-3 z-50 px-5">
        {/* arrow left */}
        <button
          onClick={prevSlider}
          className="flex justify-center items-center hover:bg-white/30 rounded-full w-6 h-6 md:w-8 md:h-8"
        >
          <svg
            viewBox="0 0 1024 1024"
            className="w-4 h-4 md:w-6 md:h-6 icon"
            xmlns="http://www.w3.org/2000/svg"
            fill="#000000"
          >
            <g strokeWidth="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              <path
                fill="#0095FF"
                d="M685.248 104.704a64 64 0 010 90.496L368.448 512l316.8 316.8a64 64 0 01-90.496 90.496L232.704 557.248a64 64 0 010-90.496l362.048-362.048a64 64 0 0190.496 0z"
              ></path>
            </g>
          </svg>
        </button>
        {/* arrow right */}
        <button
          onClick={nextSlider}
          className="flex justify-center items-center hover:bg-white/30 rounded-full w-6 h-6 md:w-8 md:h-8"
        >
          <svg
            viewBox="0 0 1024 1024"
            className="w-4 h-4 md:w-6 md:h-6 icon"
            xmlns="http://www.w3.org/2000/svg"
            fill="#000000"
            transform="rotate(180)"
          >
            <g strokeWidth="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              <path
                fill="#0095FF"
                d="M685.248 104.704a64 64 0 010 90.496L368.448 512l316.8 316.8a64 64 0 01-90.496 90.496L232.704 557.248a64 64 0 010-90.496l362.048-362.048a64 64 0 0190.496 0z"
              ></path>
            </g>
          </svg>
        </button>
      </div>
      {/* text container here */}
      <div
        data-aos="fade-right"
        data-aos-duration="1000"
        className="w-full md:w-1/2 px-8 md:px-16 lg:px-24 left-0 absolute drop-shadow-2xl text-white z-10"
      >
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 tracking-tight leading-tight space-y-2">
          {sliders[currentSlider].title}
        </h1>
        <p className="text-sm md:text-base lg:text-lg font-light text-gray-100 max-w-md">
          {sliders[currentSlider].des}
        </p>
        <button className="py-3 px-8 mt-8 bg-primary rounded-full hover:bg-secondary transition-all duration-300 text-white font-medium flex items-center justify-center shadow-lg hover:shadow-primary/50 gap-3 group">
          <span className="font-semibold tracking-wider">ALL FOODS</span>
          <svg className="w-5 h-5 group-hover:translate-x-1 duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </button>
      </div>
      {/* slider container */}
      <div
        data-aos="fade-left"
        data-aos-duration="1000"
        data-aos-delay="200"
        className="w-1/2 ml-auto overflow-hidden object-cover absolute -right-5 lg:-right-16 z-50 px-4 py-10"
      >
        <div
          className="ease-linear duration-300 flex gap-4 items-center"
          style={{
            transform: `translateX(-${currentSlider * (isSmallScreen ? 98 : 200)
              }px)`,
          }}
        >
          {/* sliders */}
          {sliders.map((slide, inx) => (
            <img
              key={inx}
              src={slide.img}
              className={`h-[300px] md:h-[400px]   min-w-[90px] lg:min-w-[200px]  ${currentSlider - 1 === inx ? "scale-0" : "scale-100 delay-500"
                } drop-shadow-lg shadow-lg shadow-black bg-black/50 duration-300 rounded-lg z-50`}
              alt={slide.title}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Banner;
