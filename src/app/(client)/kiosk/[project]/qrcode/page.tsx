'use client';
import React from "react";
import { useGetProjectsByIDQuery } from "@/lib/slice/api/projectApiSlice";
import { useQRCode } from "next-qrcode";
import { useSearchParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import KioskNavbar from "@/components/kiosk/KioskNavbar";

export default function KioskQRCode() {
    const searchParams = useSearchParams();
    // const backLink = searchParams.get("backLink");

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

    const { Canvas } = useQRCode();

    return (
        <main className="bg-black h-full">

            {/* Top Section */}
            {/* <div className="relative flex items-center justify-between w-full p-6">
                <Link href={backLink ? backLink : `/kiosk/${queryProjectName}/explore`} className="flex flex-row bg-gray-600 py-8 px-12 rounded-3xl uppercase font-bold text-white text-3xl">
                    <MdArrowBackIosNew className="text-white h-10 w-10 mr-4" /> Back
                </Link>
                <Link href={`/kiosk/${queryProjectName}/explore`} className="flex flex-row bg-gray-600 py-8 px-12 rounded-3xl uppercase font-bold text-white text-3xl">🏠&nbsp;&nbsp; Home</Link>
            </div> */}
            <KioskNavbar projectName={queryProjectName} />

            {
                project && projectName ? (
                    <div className=" relative p-6">
                        {/* Heading */}
                        <div className="flex flex-col justify-center items-center mt-24">
                            <h1 className="text-white font-bold text-6xl mb-4">Scan QR to visit</h1>
                            <h1 className="text-white font-bold text-6xl mb-4">{projectName} on</h1>
                            <h1 className="text-white font-bold text-6xl mb-4">rezide.in</h1>
                        </div>

                        {/* QR Code */}
                        <div className="flex flex-col justify-center items-center mt-20 bg-white rounded-3xl h-[1000px]">
                            <Canvas
                                text={`https://rezide.in/project/${projectId}`}
                                options={{
                                    errorCorrectionLevel: 'M',
                                    scale: 8,
                                }}
                            />
                        </div>
                    </div>
                ) : (
                    <div className="relative p-6">
                        {/* Heading */}
                        <div className="flex flex-col justify-center items-center gap-8">
                            <Skeleton className="w-[400px] h-12 bg-gray-600 rounded-lg" />
                            <Skeleton className="w-[600px] h-12 bg-gray-600 rounded-lg" />
                            <Skeleton className="w-[300px] h-12 bg-gray-600 rounded-lg" />
                        </div>

                        {/* QR Code */}
                        <div className="flex flex-col justify-center items-center mt-20 bg-white rounded-3xl h-[1000px]">
                            <Skeleton className="w-[400px] h-[400px] bg-gray-400 rounded-lg" />
                        </div>
                    </div>
                )
            }
        </main>
    );
}
