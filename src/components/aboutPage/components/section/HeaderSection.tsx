import Link from 'next/link';
import React from 'react'

const HeaderSection = () => {
  return (
    <>
      <div className="fixed left-5 lg:left-20 top-5 z-50">
        <h1 className="text-4xl font-extrabold text-[#999999]">
          <Link href="https://rezide.in/">Z</Link>
        </h1>
      </div>
    </>
  );
}

export default HeaderSection
