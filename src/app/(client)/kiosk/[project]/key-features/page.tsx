'use client';
import React from "react";
import { MdArrowBackIosNew, MdOutlineQrCodeScanner } from "react-icons/md";
import { useGetProjectsByIDQuery } from "@/lib/slice/api/projectApiSlice";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useQRCode } from "next-qrcode";
import { Skeleton } from "@/components/ui/skeleton";
import KioskNavbar from "@/components/kiosk/KioskNavbar";

export default function KioskKeyFeatures() {
    const queryProjectName = localStorage.getItem("kioskProject");
    const projectId = localStorage.getItem("kioskProjectId");

    const {
        data: getProjects,
        isLoading: isLoadingProjects,
    } = useGetProjectsByIDQuery({
        projectIds: [projectId ? projectId : ""],
    });
    const project = getProjects && getProjects.data?.length > 0 ? getProjects.data[0] : "";
    const projectName = project ? project.general_information.project_name : "";
    const highlights = project && project.project_description.highlights.length > 0 ? project.project_description.highlights : "";

    const { Canvas } = useQRCode();

    return (
        project ? (
            <main className="bg-black flex flex-col h-screen">

                {/* Top Section */}
                {/* <div className="relative flex items-center justify-between w-full p-6">
                    <Link href={`/kiosk/${queryProjectName}/explore`} className="flex flex-row bg-gray-600 py-8 px-12 rounded-lg uppercase font-bold text-white text-3xl"><MdArrowBackIosNew className="text-white h-10 w-10 mr-4" /> Back</Link>
                    <Link href={`/kiosk/${queryProjectName}`} className="flex flex-row bg-gray-600 py-8 px-12 rounded-lg uppercase font-bold text-white text-3xl">🏠&nbsp;&nbsp; Home</Link>
                </div> */}
                <KioskNavbar projectName={queryProjectName} />

                {/* Content Wrapper */}
                <div className=" relative p-6">
                    {/* Heading */}
                    <div className="flex justify-between items-center p-2">
                        <div className="flex flex-col relative">
                            <h1 className="text-white font-bold text-6xl mb-4">Key Features</h1>
                            {
                                isLoadingProjects || !project ? (
                                    <Skeleton className="h-10 w-[300px] bg-gray-600" />
                                ) : (
                                    <h2 className="text-white opacity-75 font-semibold text-4xl">{projectName}</h2>
                                )
                            }
                        </div>

                        {/* QRCode */}
                        <div className="bg-white h-40 w-40 rounded-xl overflow-hidden flex justify-center items-center">
                            {
                                isLoadingProjects || !project ? (
                                    <Skeleton className="h-40 w-40 bg-gray-600 rounded-xl" />
                                ) : (
                                    <Link href={`/kiosk/${queryProjectName}/qrcode`}>
                                        <Canvas
                                            text={`https://www.rezide.in/project/${projectId}`}
                                            options={{
                                                errorCorrectionLevel: 'M',
                                                scale: 4,
                                                color: {
                                                    dark: "#000000",
                                                    light: "#FFFFFF",
                                                }
                                            }}
                                        />
                                    </Link>
                                )
                            }
                        </div>
                    </div>

                    {/* Old Heading */}
                    {/* <div className="flex flex-col justify-center items-center">
                        <h1 className="text-white font-bold text-6xl mb-4">Key Features</h1>
                        <h2 className="flex text-white opacity-75 font-semibold text-4xl">
                            {projectName}
                            <Link href={{
                                pathname: `/kiosk/${queryProjectName}/qrcode`,
                                query: {
                                    backLink: `/kiosk/${queryProjectName}/key-features`,
                                }
                            }}>
                                <MdOutlineQrCodeScanner className="text-white h-10 w-10 ml-4" />
                            </Link>
                        </h2>
                    </div> */}

                    {/* Highlights */}
                    <ScrollArea className="mt-12 h-[1500px]">
                        <div className="grid gap-8">
                            {
                                highlights && highlights.map((highlight: string, index: number) => (
                                    <div className="bg-white rounded-3xl flex text-left items-start py-12 px-12" key={index}>
                                        <p className="text-black text-5xl font-medium leading-normal">
                                            {highlight}
                                        </p>
                                    </div>
                                ))
                            }
                        </div>
                    </ScrollArea>
                </div>
            </main>
        ) : (
            <main className="flex bg-black w-full h-full items-center justify-center">
                <p className="text-3xl text-white">Loading Project...</p>
            </main>
        )
    );
}
