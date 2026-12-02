import React from "react";
import KioskLandingPage from "./landing/page";

export async function generateMetadata() {
  return {
    title: `Home`,
  };
}

const HomePage = async ({
  params,
}: {
  params: Promise<{ project: string }>;
}) => {
  // const projects = await fetch(
  //   `https://api.rezide.in/v1/admin/Inventory/project/filter/new?${queryParams.toString()}`
  // ).then((res) => res.json());

  // console.log("project", projects);

  return <KioskLandingPage params={params} />;
};

export default HomePage;
