'use client';
import Link from "next/link"
import { MdArrowBackIosNew } from "react-icons/md"
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

type NavbarProps = {
    projectName?: string | null,
    backButtonText?: string | null
}

const KioskNavbar: React.FC<NavbarProps> = ({ projectName, backButtonText }) => {
    const router = useRouter();

    const handleGoBack = () => {
        router.back();
    }

    return (
        <div className="relative flex items-center justify-between w-full p-6 z-50">
            <Button className="flex flex-row bg-gray-600 py-12 px-12 rounded-3xl uppercase font-bold text-white text-3xl" onClick={handleGoBack} ><MdArrowBackIosNew className="text-white h-10 w-10 mr-4" /> {backButtonText ? backButtonText : "Back"}</Button>
            <Link href={`/kiosk/${projectName}/explore`} className="flex flex-row bg-gray-600 py-8 px-12 rounded-3xl uppercase font-bold text-white text-3xl">🏠&nbsp;&nbsp; Home</Link>
        </div>
    )
}

export default KioskNavbar;