"use client";

import React from "react";
import Image from "next/image";
import TitleBox from "../common/TitleBox";

interface HeroBannerSectionProps {
  title?: string;
  subtitle?: string;
  description?: string;
  leftImage?: string;
  rightImage?: string;
}

export const HeroBannerSection: React.FC<HeroBannerSectionProps> = ({
  title = "NEW VIBES",
  subtitle = "Summer is here - discover our new collection of vibrant colors and breezy designs that capture the feeling of freedom in every moment...",
  description = "",
  leftImage = "/assets/images/Hero_Left.jpg",
  rightImage = "/assets/images/Hero_RIght.jpg",
}) => {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Top Checkered Pattern */}
      <div className="relative w-full h-12 md:h-20">
        <Image
          src="/assets/images/pattern_top.png"
          alt="Top Pattern"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative bg-cream py-8 md:py-0">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center">
            {/* Left Image */}
            <div className="flex justify-center">
              <div className="">
                <Image
                  src={leftImage}
                  alt="Hero Left"
                  width={400}
                  height={500}
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Center Content */}
            <div className="flex flex-col items-center justify-center text-center">
              {/* Title with Decorative Elements */}
              <div className="relative mb-6">
                {/* Star Burst Top Left */}
                <div className="absolute -top-8 -left-8 text-secondary-500 opacity-70">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="currentColor"
                  >
                    <path d="M20 2L24 15H37L27 22L31 35L20 28L9 35L13 22L3 15H16L20 2Z" />
                  </svg>
                </div>

                {/* Main Title */}
                <MainTitle title={title} />
                {/* Star behind title */}
                <div className="absolute -top-20 -right-8 text-secondary-500 opacity-70">
                  <Image src={"/assets/icons/star2.png"} alt="Star" width={150} height={150}  />
                </div>

                {/* Star Burst Bottom Right */}
                <div className="absolute -bottom-8 -right-8 text-secondary-500 opacity-70">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="currentColor"
                  >
                    <path d="M20 2L24 15H37L27 22L31 35L20 28L9 35L13 22L3 15H16L20 2Z" />
                  </svg>
                </div>
              </div>

              {/* Subtitle/Description */}
              <p className="text-sm md:text-base text-neutral-700 leading-relaxed max-w-xs md:max-w-sm">
                {subtitle}
              </p>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <div className="">
                <Image
                  src={rightImage}
                  alt="Hero Right"
                  width={375}
                  height={400}
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Checkered Pattern */}
      <div className="relative w-full h-12 md:h-20">
        <Image
          src="/assets/images/pattern_bot.png"
          alt="Bottom Pattern"
          fill
          className="object-cover"
          priority
        />
      </div>
    </section>
  );
};

const MainTitle = ({ title }: { title: string }) => {
  return (
    <h1
      className="text-5xl md:text-7xl font-bold font-holtwood text-secondary-500 drop-shadow-lg"
      style={{
        textShadow: `
                      4px 4px 0px #2946A2,
                      8px 8px 0px rgba(0,0,0,0.1)
                    `,
        letterSpacing: "0.05em",
      }}
    >
      {title}
    </h1>
  );
};
