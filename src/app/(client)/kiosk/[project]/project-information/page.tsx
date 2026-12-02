'use client';
import React, { useState } from "react";
import { useGetProjectsByIDQuery } from "@/lib/slice/api/projectApiSlice";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsTrigger } from "@/components/ui/tabs";
import { TabsList } from "@radix-ui/react-tabs";
import UnitPlans from "@/components/kiosk/UnitPlans";
import KioskNavbar from "@/components/kiosk/KioskNavbar";
import { useQRCode } from "next-qrcode";

export default function KioskProjectInformation() {
    const queryProjectName = localStorage.getItem("kioskProject");
    const projectId = localStorage.getItem("kioskProjectId");
    const backLink = `/kiosk/${queryProjectName}/project-information`;

    const [title, setTitle] = useState('Project Information');

    const {
        data: getProjects,
        isLoading: isLoadingProjects,
    } = useGetProjectsByIDQuery({
        projectIds: [projectId ? projectId : ""],
    });
    const project = getProjects && getProjects.data?.length > 0 ? getProjects.data[0] : "";
    const projectName = project ? project.general_information.project_name : "";
    const projectViews = project ? project.project_description.apartment_views : "";
    const projectViewsAcc = projectViews && projectViews.length > 0 && projectViews.reduce((acc: any[][], value: any, index: number, array: { [x: string]: any; }) => {
        if (index % 2 === 0) {
            acc.push([
                {
                    id: index + 1,
                    name: value
                },
                {
                    id: index + 2,
                    name: array[index + 1]
                }
            ]);
        }

        return acc;
    }, []);


    // ${config.config_type} - 
    //  - ${config.rera_area !== "-" ? config.rera_area : config.carpet_area !== "-" ? config.carpet_area : config.built_up_area} Sq.Ft
    const unitPlans = project && project?.configuration
        ?.map((config: any) => {
            return config.unit_plan
                ? {
                    url: config.unit_plan,
                    label: `${config.bhk} (${config.rera_area !== "-" ? config.rera_area : config.carpet_area !== "-" ? config.carpet_area : config.built_up_area} Sq.Ft)`,
                    id: config._id
                }
                : null;
        })
        .filter((item: any) => item !== null);

    const projectSummaryItems = [
        [
            {
                name: "No. of Towers",
                value: project ? project.towerCount : 0
            },
            {
                name: "Total Units",
                value: project ? project.no_units : 0
            },
        ],
        [
            {
                name: "Total Area",
                value: project ? project.general_information.acres + " acres" : 0
            },
            {
                name: "Total Amenities",
                value: project ? project.amenities.length : 0
            }
        ]
    ];

    const { Canvas } = useQRCode();

    return (
        <main className="bg-black h-full">

            {/* Top Section */}
            <KioskNavbar projectName={queryProjectName} />

            {
                project && projectName ? (
                    <div className="flex flex-col h-screen relative overflow-hidden">
                        {/* Heading */}
                        <div className="flex justify-between items-center p-8">
                            {/* Heading */}
                            <div className="flex flex-col relative">
                                <h1 className="text-white font-bold text-6xl mb-4">{title}</h1>
                                <h2 className="text-white opacity-75 font-semibold text-4xl">{projectName}</h2>
                            </div>

                            {/* QRCode */}
                            <div className="bg-white h-40 w-40 rounded-xl overflow-hidden flex justify-center items-center">
                                <Link href={{
                                    pathname: `/kiosk/${queryProjectName}/qrcode`,
                                    query: {
                                        backLink: `/kiosk/${queryProjectName}/project-information`,
                                    }
                                }}>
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
                            </div>
                        </div>

                        {/* Old Heading */}
                        {/* <div className="flex flex-col justify-center items-center p-6">
                            <h1 className="text-white font-bold text-6xl mb-4">{title}</h1>
                            <div className="flex justify-center gap-4 mt-2">
                                <h2 className="text-white opacity-75 font-semibold text-4xl">{projectName}</h2>
                                <Link href={{
                                    pathname: `/kiosk/${queryProjectName}/qrcode`,
                                    query: { backLink: backLink }
                                }} ><MdOutlineQrCodeScanner className="text-white h-12 w-12" /></Link>
                            </div>
                        </div> */}

                        {/* Details */}
                        <Tabs defaultValue="project-summary" className="relative mt-12 flex-1">
                            <TabsList className="bg-white absolute bottom-40 left-0 grid grid-cols-4 w-full">
                                <TabsTrigger value="project-summary" className="text-4xl uppercase p-12 text-wrap data-[state=active]:bg-black data-[state=active]:text-white rounded-none border-r-2 border-black" onClick={() => setTitle('Project Information')}>Project Summary</TabsTrigger>
                                <TabsTrigger value="location-benefits" className="text-4xl uppercase p-12 text-wrap data-[state=active]:bg-black data-[state=active]:text-white rounded-none border-r-2 border-black" onClick={() => setTitle('Location Benefits')}>Location Benefits</TabsTrigger>
                                <TabsTrigger value="available-views" className="text-4xl uppercase p-12 text-wrap data-[state=active]:bg-black data-[state=active]:text-white rounded-none border-r-2 border-black" onClick={() => setTitle('Available Views')}>Available Views</TabsTrigger>
                                <TabsTrigger value="unit-plans" className="text-4xl uppercase p-12 text-wrap data-[state=active]:bg-black data-[state=active]:text-white rounded-none border-r-2 border-black" onClick={() => setTitle('Unit Plans')}>Unit Plans</TabsTrigger>
                            </TabsList>

                            {/* Project Summary */}
                            <TabsContent value="project-summary">
                                <div className="bg-white rounded-3xl p-4 m-6">
                                    {
                                        projectSummaryItems.map((item, index: number) => (
                                            <div className="flex items-center justify-between p-6 border-b-2 border-gray-200" key={index}>
                                                <div className="basis-1/2">
                                                    <h3 className="text-gray-400 uppercase text-3xl font-semibold mb-2">{item[0].name}</h3>
                                                    <p className="text-black text-3xl font-medium">{item[0].value}</p>
                                                </div>
                                                <div className="basis-1/2">
                                                    <h3 className="text-gray-400 uppercase text-3xl font-semibold mb-2">{item[1].name}</h3>
                                                    <p className="text-black text-3xl font-medium">{item[1].value}</p>
                                                </div>
                                            </div>
                                        ))
                                    }
                                </div>
                            </TabsContent>

                            {/* Location Benefits */}
                            <TabsContent value="location-benefits">
                                <div className="bg-white rounded-3xl p-4 m-6">
                                    {
                                        projectSummaryItems.map((item, index: number) => (
                                            <div className="flex items-center justify-between p-6 border-b-2 border-gray-200" key={index}>
                                                <div className="basis-1/2">
                                                    <h3 className="text-gray-400 uppercase text-3xl font-semibold mb-2">{item[0].name}</h3>
                                                    <p className="text-black text-3xl font-medium">{item[0].value}</p>
                                                </div>
                                                <div className="basis-1/2">
                                                    <h3 className="text-gray-400 uppercase text-3xl font-semibold mb-2">{item[1].name}</h3>
                                                    <p className="text-black text-3xl font-medium">{item[1].value}</p>
                                                </div>
                                            </div>
                                        ))
                                    }
                                </div>
                            </TabsContent>

                            {/* Available Views */}
                            <TabsContent value="available-views">
                                <div className="bg-white rounded-3xl p-4 m-6">
                                    {
                                        projectViewsAcc && projectViewsAcc.length > 0 && projectViewsAcc.map((item: [{ id: number; name: string; }, { id: number; name: string; }], index: number) => {
                                            return (
                                                <div className="flex items-center justify-between p-6 border-b-2 border-gray-200" key={index}>
                                                    <div className="basis-1/2">
                                                        <h3 className="text-gray-400 uppercase text-3xl font-semibold mb-2">View {item[0].id}</h3>
                                                        <p className="text-black text-3xl font-medium">{item[0].name}</p>
                                                    </div>
                                                    {
                                                        item[1].name && <div className="basis-1/2">
                                                            <h3 className="text-gray-400 uppercase text-3xl font-semibold mb-2">View {item[1].id}</h3>
                                                            <p className="text-black text-3xl font-medium">{item[1].name}</p>
                                                        </div>
                                                    }
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                            </TabsContent>

                            {/* Unit Plans */}
                            <TabsContent value="unit-plans" className="w-full">
                                <UnitPlans data={unitPlans} />
                            </TabsContent>
                        </Tabs>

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
