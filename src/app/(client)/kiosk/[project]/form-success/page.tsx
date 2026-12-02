'use client';
import React, { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Player } from "@lottiefiles/react-lottie-player"
import { MdOutlineClose } from "react-icons/md";
import { useRouter } from "next/navigation";

export default function KioskFormSuccess() {
    const searchParams = useSearchParams();
    const brokerName = searchParams.get("brokerName");

    const router = useRouter();
    const projectName = localStorage.getItem("kioskProject") || "";
    const MOVE_TO_EXPLORE_TIMER = 3000;

    useEffect(() => {
        if (brokerName && projectName) {
            setTimeout(() => {
                handleClose();
            }, MOVE_TO_EXPLORE_TIMER);
        }
    }, []);

    const handleClose = () => {
        router.replace(`/kiosk/${projectName}/explore`);
    };

    return (
        brokerName ? (
            <main className="relative bg-white h-full flex flex-col">
                {/* Top Section */}
                <div className="h-20 w-20 absolute top-12 right-12 flex justify-center items-center z-10" onClick={handleClose}>
                    <MdOutlineClose className="h-20 w-20 text-black" />
                </div>

                {/* Content Wrapper */}
                <div className="relative p-6 mt-12 flex flex-col flex-1 justify-center items-center">
                    <Player
                        autoplay
                        keepLastFrame
                        src="https://lottie.host/5329b799-97ed-4046-a44b-02dfbe47a221/sjyErm1Q3e.json"
                        style={{ height: '500px', width: '500px' }}
                    ></Player>

                    <h1 className="text-black font-bold text-6xl mb-4 leading-normal uppercase text-center">Details submitted<br></br> successfully!</h1>

                    <h2 className="text-gray-400 font-bold text-4xl mb-4 leading-normal text-center">We have forwarded your request to<br></br> {brokerName}</h2>
                </div>
            </main>
        ) : (
            <main className="flex bg-black w-full h-full items-center justify-center">
                <p className="text-3xl text-white">Loading...</p>
            </main>
        )
    );
}
