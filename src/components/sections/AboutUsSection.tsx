"use client";

import React from "react";
import { Container } from "../common/Container";
import { ABOUT_CONFIG } from "@/config";
import TitleBox from "../common/TitleBox";

interface AboutItem {
  number: string;
  title: string;
  description: string;
}

interface AboutUsSectionProps {
  items?: AboutItem[];
}

export const AboutUsSection: React.FC<AboutUsSectionProps> = ({
  items = ABOUT_CONFIG,
}) => {
  return (
    <section className="relative py-16">
      {/* Cream Background */}
      <div className="absolute inset-0 bg-cream -z-10" />

      {/* Checkered Pattern Background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #2946A2 25%, transparent 25%),
            linear-gradient(-45deg, #2946A2 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, #2946A2 75%),
            linear-gradient(-45deg, transparent 75%, #2946A2 75%)
          `,
          backgroundSize: "40px 40px",
          backgroundPosition: "0 0, 0 20px, 20px -20px, -20px 0px",
          backgroundRepeat: "repeat",
        }}
      />

      {/* Star Burst Decoration */}
      <div className="absolute top-8 right-12 text-secondary opacity-60">
        <svg
          fill="#F65003"
          height="130px"
          width="130px"
          version="1.1"
          id="Layer_1"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 511.999 511.999"
          xmlSpace="preserve"
          stroke="#F65003"
        >
          <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
          <g
            id="SVGRepo_tracerCarrier"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></g>
          <g id="SVGRepo_iconCarrier">
            <g>
              <g>
                <path d="M505.917,217.41c5.516-5.377,7.463-13.268,5.084-20.593c-2.381-7.325-8.594-12.564-16.217-13.671l-152.358-22.138 c-0.118-0.017-0.222-0.092-0.276-0.201l-68.136-138.06C270.605,15.84,263.701,11.548,256,11.548 c-7.701,0-14.605,4.291-18.014,11.198l-68.136,138.06c-0.054,0.109-0.158,0.184-0.277,0.202L17.214,183.147 c-7.622,1.107-13.836,6.346-16.217,13.671c-2.38,7.327-0.433,15.217,5.084,20.593L116.33,324.876 c0.087,0.085,0.126,0.206,0.105,0.326L90.409,476.944c-2.069,12.06,7.484,23.505,19.779,23.505c3.192,0,6.401-0.77,9.367-2.328 l136.275-71.645c0.107-0.057,0.233-0.057,0.341,0.001l136.273,71.642c6.818,3.586,14.924,3,21.156-1.529 c6.232-4.528,9.294-12.057,7.991-19.647L395.565,325.2c-0.021-0.12,0.018-0.241,0.105-0.325L505.917,217.41z M376.128,328.536 l26.025,151.743c0.028,0.159,0.039,0.224-0.146,0.359c-0.184,0.133-0.243,0.104-0.387,0.028l-136.272-71.642 c-5.853-3.079-12.844-3.079-18.697-0.001l-136.273,71.644c-0.143,0.076-0.202,0.105-0.386-0.028 c-0.184-0.135-0.174-0.2-0.146-0.36l26.025-151.743c1.119-6.518-1.041-13.165-5.777-17.781L19.846,203.289 c-0.116-0.113-0.164-0.159-0.093-0.377c0.071-0.217,0.137-0.226,0.297-0.25l152.358-22.139 c6.543-0.951,12.198-5.058,15.125-10.988l68.136-138.06c0.071-0.145,0.101-0.205,0.33-0.205c0.229,0,0.259,0.06,0.33,0.205 l68.136,138.064c2.927,5.929,8.581,10.038,15.124,10.988l152.358,22.138c0.16,0.024,0.226,0.033,0.297,0.25 c0.071,0.217,0.022,0.264-0.093,0.377L381.906,310.757C377.169,315.373,375.009,322.02,376.128,328.536z"></path>{" "}
              </g>
            </g>
          </g>
        </svg>
      </div>

      <Container className="relative z-10">
        {/* Title */}
        <div className="text-center mb-12">
          <TitleBox title="ABOUT US" />

          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="flex-1 h-0.5 bg-neutral-400" />
            <div className="flex-1 h-0.5 bg-neutral-400" />
          </div>
        </div>

        {/* About Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-white border-4 border-primary p-6 md:p-8 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Number */}
              <div className="mb-4">
                <span
                  className="text-5xl md:text-6xl font-bold"
                  style={{
                    color: "#2946A2",
                    opacity: 0.3,
                    fontFamily: "var(--font-holtwood), sans-serif",
                  }}
                >
                  {item.number}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg md:text-xl font-bold text-secondary mb-4 tracking-wide">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm md:text-base text-neutral-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
