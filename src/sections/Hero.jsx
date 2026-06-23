import { useState } from "react";

import { shoes, statistics } from "../constants";
import { Button, ShoeCard } from "../components";
import { bigShoe1 } from "../assets/images";
import { arrowRight } from "../assets/icons";


const Hero = () => {
  const [bigShoeImg, setBigShoeImg] = useState(bigShoe1);
  return (
  <section
  id="home"
  className="relative w-full flex xl:flex-row flex-col justify-center min-h-screen gap-10 max-container overflow-hidden pb-10"
>
  {/* Background Effects */}
  <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-coral-red/20 blur-[120px] rounded-full" />
  <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-orange-300/20 blur-[100px] rounded-full" />

  {/* Left Side */}
  <div className="relative xl:w-2/5 flex flex-col justify-center items-start w-full max-xl:padding-x pt-28 z-10">
    
    <div className="px-4 py-2 rounded-full bg-coral-red/10 border border-coral-red/20 mb-6">
      <p className="text-sm font-semibold tracking-wider uppercase text-coral-red">
        Summer Collection 2026
      </p>
    </div>

    <h1 className="font-palanquin font-extrabold text-[96px] leading-[95px] max-sm:text-[72px] max-sm:leading-[78px]">
      <span className="relative inline-block">
        The New
      </span>

      <br />

      <span className="text-coral-red">Nike</span>{" "}
      <span className="text-slate-900">Shoes</span>
    </h1>

    <p className="font-montserrat text-slate-500 text-lg leading-8 mt-8 mb-12 max-w-md">
      Discover stylish Nike arrivals, premium comfort, and innovative
      performance crafted for every step of your journey.
    </p>

    <div className="flex items-center gap-5">
      <Button label="Shop Now" iconUrl={arrowRight} />

      <button className="font-semibold text-slate-700 hover:text-coral-red transition">
        Learn More → 
      </button>
    </div>

    {/* Stats */}
    <div className="flex flex-wrap gap-8 mt-10">
      {statistics.map((stat, index) => (
        <div
          key={index}
          className="group bg-white shadow-lg rounded-2xl px-6 py-5 hover:-translate-y-2 transition-all duration-300"
        >
          <p className="text-3xl font-palanquin font-bold">
            {stat.value}
          </p>

          <p className="text-slate-500 mt-2 font-montserrat">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  </div>

  {/* Right Side */}
  <div className="relative flex-1 flex justify-center items-center xl:min-h-screen max-xl:py-40">

    {/* Large Circle Background */}
    <div className="absolute w-[650px] h-[650px] rounded-full bg-gradient-to-br from-coral-red via-orange-400 to-yellow-300 opacity-20 blur-2xl" />

    {/* Shoe */}
    <img
      src={bigShoeImg}
      alt="shoe collection"
      width={650}
      height={530}
      className="
        object-contain
        relative
        z-10
        drop-shadow-[0_40px_40px_rgba(0,0,0,0.25)]
        hover:scale-105
        transition-all
        duration-500
      "
    />

    {/* Shoe Selector */}
    <div className='flex sm:gap-6 gap-4 absolute -bottom-[5%] sm:left-[10%] max-sm:px-6'>
          {shoes.map((image, index) => (
            <div key={index}>
              <ShoeCard
                index={index}
                imgURL={image}
                changeBigShoeImage={(shoe) => setBigShoeImg(shoe)}
                bigShoeImg={bigShoeImg}
              />
            </div>
          ))}
        </div>
 

    {/* Huge Background Text */}
    <h2
      className="
        absolute
        text-[220px]
        font-black
        text-slate-100
        select-none
        -z-0
        tracking-wider
      "
    >
      NIKE
    </h2>
  </div>
</section>
  );
};

export default Hero;