"use client";
import React, { useEffect, useState } from "react";
import {
  useGetProjectsByFiltersQuery,
  useGetProjectsByIDQuery,
} from "@/lib/slice/api/projectApiSlice";
import Image from "next/image";
import { photoBaseURL } from "@/utils/urls";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { redirect } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

interface AvailableUnitsProps {
  params: Promise<{ project: string }>;
}

type ProjectImage = {
  _id: string;
  label: string;
  url: string;
};

export default function KioskLandingPage(props: AvailableUnitsProps) {
  const params = React.use(props.params);
  const [fillerWidth, setFillerWidth] = useState(0);
  const [currentProjectImage, setCurrentProjectImage] = useState<number>(0);
  const sliderTimer = 500;

  const queryParams = new URLSearchParams();
  queryParams.set(
    "searchQuery",
    params?.project ? params.project.split("-").join(" ") : ""
  );

  const searchQuery = params?.project
    ? params.project.split("-").join(" ")
    : "";

  const { data: getProjects, isLoading: isLoadingProjects } =
    useGetProjectsByFiltersQuery({
      page: 1,
      pageSize: 1,
      project_names_localities_subRegions: [searchQuery],
    });
  const projects = getProjects !== undefined ? getProjects.data : "";
  const project = projects && projects?.length > 0 ? projects[0] : "";
  const projectId = project && project._id;
  const projectImages = project && project.images;

  const { data: getProject, isLoading: isProjectLoading } =
    useGetProjectsByIDQuery({
      projectIds: [projectId ? projectId : ""],
    });

  const detailedProject =
    getProject && getProject.data?.length > 0 ? getProject.data[0] : "";
  const developerLogo =
    detailedProject && detailedProject?.general_information?.logo;

  localStorage.setItem("kioskProject", params.project ? params.project : "");
  localStorage.setItem("kioskProjectId", project && project._id);

  useEffect(() => {
    if (projectImages && projectImages.length > 0) {
      const timer = setInterval(() => {
        setFillerWidth((previousWidth) => {
          if (previousWidth >= 1920) {
            return 0;
          }

          return previousWidth + 1;
        });
      }, sliderTimer);

      return () => clearInterval(timer);
    }
  }, [getProjects]);

  // useEffect(() => {
  //   if (fillerWidth >= 1920) {
  //     setCurrentProjectImage((previousCurrentImage) => {
  //       if (previousCurrentImage === projectImages.length - 1) {
  //         redirect(`/kiosk/${params.project}/explore`);
  //         // return 0;
  //       }
  //       return previousCurrentImage + 1;
  //     });
  //   }
  // }, [fillerWidth]);

  return project ? (
    <main className="relative h-screen w-screen overflow-hidden bg-black">
      {/* Background Image */}
      {/* <Image
                    src={`${photoBaseURL}/${projectImages[currentProjectImage].url}`}
                    fill
                    // className="absolute w-[200%] h-auto object-cover object-left top-0 left-0 animate-pan"
                    className="absolute object-cover object-left max-w-max h-full top-0 left-0 animate-pan"
                    alt="project image"
                    priority
                />  */}
      {/* <img
        src={`${photoBaseURL}/${projectImages[currentProjectImage].url}`}
        className="absolute left-0 top-0 h-full max-w-max animate-pan object-cover object-left opacity-65"
        alt="project image"
      /> */}
      <Image
        src={`${photoBaseURL}/${projectImages[currentProjectImage].url}`}
        className="absolute bottom-0 left-0 right-0 top-0 h-full min-w-fit animate-pan object-cover object-left opacity-65"
        alt="project image"
        priority
        width={1920}
        height={1080}
      />
      {/* <div className="relative h-screen w-screen">
        <Image
          src={`${photoBaseURL}/${projectImages[currentProjectImage].url}`}
          className="h-full max-w-max animate-pan object-cover object-left"
          alt="project image"
          priority
          width={1920}
          height={1920}
          // fill
        />
      </div> */}

      {/* Top Section */}
      <div className="absolute bottom-0 left-0 w-full">
        <div className="relative flex w-full flex-col items-center">
          <Link
            href={`/kiosk/${params.project}/explore`}
            className="rounded-2xl bg-red-600 px-48 py-12 text-4xl font-bold uppercase text-white"
          >
            Tap to Explore
          </Link>
        </div>

        <div className="mt-12 flex items-center justify-between gap-4 p-12">
          {projectImages &&
            projectImages.length > 0 &&
            projectImages.map((projectImage: ProjectImage, index: number) => (
              <div
                className={cn(
                  "h-4 basis-1/3 overflow-hidden rounded-3xl bg-gray-600",
                  `basis-1/${projectImages.length}`
                )}
                key={index}
              >
                {currentProjectImage > index && (
                  <div className="h-full w-full bg-white"></div>
                )}
                {currentProjectImage === index && (
                  <div
                    className="h-full bg-white"
                    style={{
                      width: `${fillerWidth}%`,
                    }}
                  ></div>
                )}
              </div>
            ))}
        </div>
      </div>

      {/* Developer Logo */}
      <div className="absolute right-5 top-10 flex h-40 w-80 items-center justify-center overflow-hidden rounded-3xl">
        <Image
          src={`${photoBaseURL}/${developerLogo}`}
          className="bg-transparent object-contain"
          alt="developer logo"
          priority
          fill
        />
      </div>
    </main>
  ) : (
    <main className="flex h-full w-full items-center justify-center bg-black">
      <Skeleton className="absolute left-0 top-0 h-full w-full bg-gray-800"></Skeleton>

      {/* Top Section */}
      <div className="absolute bottom-0 left-0 flex w-full items-center justify-between gap-4 p-12">
        {Array.from({ length: 3 }).map((_, index: number) => (
          <Skeleton
            className="h-4 basis-1/3 rounded-3xl bg-gray-600"
            key={index}
          ></Skeleton>
        ))}
      </div>

      {/* Developer Logo */}
      <Skeleton className="absolute right-20 top-20 h-40 w-96 rounded-2xl bg-gray-600"></Skeleton>

      {/* Content Wrapper */}
      <div className="relative flex h-full w-full flex-col items-center justify-center">
        <Skeleton className="rounded-2xl bg-gray-600 px-72 py-12"></Skeleton>
      </div>
    </main>
  );
}
