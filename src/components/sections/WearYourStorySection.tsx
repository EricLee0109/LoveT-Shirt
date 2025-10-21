"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@heroui/react";
import { ContainerXl } from "../common/Container";

interface WearYourStorySectionProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
  image?: string;
}

export const WearYourStorySection: React.FC<WearYourStorySectionProps> = ({
  title = "WEAR YOUR STORY!",
  description = "Lorem ipsum dolor sit amet consectetur. Vel proin ultrices nisl interdum. Euismod proin proin facilisi justo non nibh. In viverra turpis iaculis gravida hac pretium duis vivamus integer. Turpis non facilisis faucibus aliquet tincidunt maecenas at scelerisque et.",
  buttonText = "Contact us",
  buttonHref = "/contact",
  image = "/assets/images/aboutUs.png",
}) => {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Top Pattern */}
      <div className="relative w-full h-6 md:h-14">
        <Image
          src="/assets/images/pattern_top.png"
          alt="Top Pattern"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Main Content Area */}
      <div className="relative bg-primary-500">
        {/* Background Text Pattern */}
        <div className="absolute w-full h-[200px] md:h-[500px]  inset-0 overflow-hidden">
          <Image
            src={"/assets/images/aboutUs_background.png"}
            alt="backgroundImage"
            fill
            className="object-cover"
          />
        </div>

        {/* Content Container */}
        <section className="relative z-10 px-8 py-8 md:py-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Side - Image */}
            <div className="flex justify-center md:justify-start">
              <div className="relative w-full h-full md:h-[500px]">
                <Image
                  src={image}
                  alt="Wear Your Story"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="flex flex-col justify-center items-end">
              {/* Title Box */}
              <div className="bg-secondary-500 text-white px-6 py-4 mb-6 inline-block w-fit">
                <h2 className="text-2xl md:text-4xl font-bold font-holtwood tracking-wide">
                  {title}
                </h2>
              </div>

              {/* Content Box with Orange Shadow */}
              <div
                className="bg-white p-6 md:p-8"
                style={{
                  boxShadow: "-20px 20px 0px #F65003",
                }}
              >
                {/* Description */}
                <p className="text-sm md:text-base text-neutral-700 leading-relaxed mb-6">
                  {description}
                </p>

                {/* Button */}
                <Button
                  as="a"
                  href={buttonHref}
                  className="bg-primary-500 text-white font-bold px-6 py-3 rounded-none hover:bg-primary-700 transition-colors"
                >
                  {buttonText} →
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Pattern */}
      <div className="relative w-full h-6 md:h-14">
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
