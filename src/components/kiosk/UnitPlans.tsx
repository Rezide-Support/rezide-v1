'use client';
import React from "react";
import Image from "next/image";
import { photoBaseURL } from "@/utils/urls";
import { Tabs, TabsList, TabsContent, TabsTrigger } from "../ui/tabs";
import { ScrollArea } from "../ui/scroll-area";

const UnitPlans: React.FC<any> = ({ data }) => {
    return (
        <main className="relative bg-black h-full">
            {
                data && data.length > 0 && (<Tabs defaultValue={data[0].id} className="p-6">
                    <TabsList className="bg-transparent">
                        <ScrollArea>
                            {
                                data.map((item: any, index: number) => <TabsTrigger value={item.id} key={index} className="bg-gray-600 text-white text-4xl uppercase p-6 data-[state=active]:bg-gray-800 data-[state=active]:text-white rounded-full m-2">{item.label}</TabsTrigger>)
                            }
                        </ScrollArea>
                    </TabsList>
                    {
                        data.map((item: any, index: number) => (
                            <TabsContent value={item.id} key={index} className="bg-white h-[1000px] overflow-hidden rounded-2xl m-2 mt-24">
                                <Image
                                    src={`${photoBaseURL}${item.url}`}
                                    width={1000}
                                    height={1000}
                                    className="h-[1000px] w-full bg-secondary object-contain"
                                    alt="unit plan image"
                                    priority
                                />
                            </TabsContent>
                        ))
                    }
                </Tabs>)
            }
        </main>
    );
}

export default UnitPlans;