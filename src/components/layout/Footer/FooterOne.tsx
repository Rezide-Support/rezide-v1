import React from "react";
import Image from "next/image";
import Link from "next/link";

export const FooterOne = () => {
  
  return (
    <footer className="bg-[#000000] pb-10 pt-10">
      <div className="container mx-auto px-2 md:px-8">
        <div className="md:grid md:grid-cols-2">
          <div className="hidden md:block">
            <Image
              src="/rezide-white-logo.png"
              width={128}
              height={40}
              alt=""
              priority
            />
            <p className="mb-5 mt-5 text-sm font-medium text-[#AFAFAF]">
              The only place for you to <br /> browse 100% trusted and <br />
              authentic properties
            </p>
          </div>
          <div className="grid grid-cols-3">
            <div className="grid gap-4 md:justify-end">
              <Link
                href="/"
                className=" text-xs font-medium text-[#FFFFFF] lg:text-sm "
              >
                Explore
              </Link>
              <Link
                href="/"
                className=" text-xs font-medium text-[#FFFFFF] lg:text-sm"
              >
                Features
              </Link>
              <Link
                href="/"
                className=" text-xs font-medium text-[#FFFFFF] lg:text-sm"
              >
                Pricing
              </Link>
              <Link
                href="/"
                className=" text-xs font-medium text-[#FFFFFF] lg:text-sm"
              >
                Newsletter
              </Link>
            </div>
            <div className="grid justify-center gap-4 md:justify-end">
              <Link
                href="/about"
                className=" text-xs font-medium text-[#FFFFFF] lg:text-sm"
              >
                About Us
              </Link>
              <Link
                href="/"
                className=" text-xs font-medium text-[#FFFFFF] lg:text-sm"
              >
                Careers
              </Link>
              <Link
                href="/"
                className=" text-xs font-medium text-[#FFFFFF] lg:text-sm"
              >
                Blog
              </Link>
              <Link
                href="/"
                className=" text-xs font-medium text-[#FFFFFF] lg:text-sm"
              >
                Help Centre
              </Link>
            </div>
            <div className="grid justify-end gap-4">
              <Link
                href="/"
                className=" text-xs font-medium text-[#FFFFFF] lg:text-sm"
              >
                Support
              </Link>
              <Link
                href="/privacy-policy"
                className=" text-xs font-medium text-[#FFFFFF] lg:text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-conditions"
                className=" text-xs font-medium text-[#FFFFFF] lg:text-sm"
              >
                Terms Of Use
              </Link>
              <Link
                href="/"
                className=" text-xs font-medium text-[#FFFFFF] lg:text-sm"
              >
                Cookies Policy
              </Link>
            </div>
          </div>
        </div>
        <p className="mt-8 text-center text-xs font-medium text-[#AFAFAF]">
          (c) 2026 Rezide. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default FooterOne;
