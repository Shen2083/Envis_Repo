"use client";
import React from "react";
import { cn } from "@/lib/utils";
import Balancer from "react-wrap-balancer";

export function LogoCloud() {
  return (
    <div className="relative w-full py-12 md:py-8 overflow-hidden">
      <div className="text-balance relative z-20 mx-auto max-w-4xl text-center text-lg font-semibold tracking-tight text-gray-700 md:text-3xl px-4">
        <Balancer>
          <h2
            className={cn(
              "inline-block text-center text-[#3D3D3D] font-inter text-[22px] font-semibold"
            )}
          >
            Trusted by UK Families
          </h2>
        </Balancer>
      </div>
    </div>
  );
}
