"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const buttons = [
  {
    label: "Status",
    value: "Project Status",
    icon: "/assets/icons/ProjectStatus.png",
  },
  { label: "Budget", value: "Budget", icon: "/assets/icons/ProjectBudget.png" },
  {
    label: "Locality",
    value: "Locality",
    icon: "/assets/icons/ProjectLocality.png",
  },
  { label: "Views", value: "Views", icon: "/assets/icons/ProjectView.png" },
  {
    label: "Landmark",
    value: "Landmark",
    icon: "/assets/icons/ProjectLandmark.png",
  },
];

type ProjectFilterButtonsProps = {
  onFilterClick: (label: string) => void;
};

const ProjectFilterButtons: React.FC<ProjectFilterButtonsProps> = ({
  onFilterClick,
}) => {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkWindowSize = () => setIsDesktop(window.innerWidth >= 640);
    checkWindowSize(); 
    window.addEventListener("resize", checkWindowSize);
    return () => window.removeEventListener("resize", checkWindowSize);
  }, []);

  return (
    <>
      {/* {isDesktop ? ( */}
        <div className="sm:flex hidden flex-wrap gap-4">
          {buttons.map((btn, idx) => (
            <button
              key={idx}
              onClick={() => onFilterClick(btn.label)}
              className="flex items-center gap-2 rounded-xl border border-gray-300 bg-gray-100 px-4 py-2 text-gray-700 transition hover:bg-gray-200"
            >
              <Image
                src={btn.icon}
                alt={btn.label}
                width={20}
                height={20}
                className="object-contain"
              />
              <span className="text-sm">{btn.label}</span>
            </button>
          ))}
        </div>
      {/* ) : ( */}
        <div className="hidden-scrollbar flex sm:hidden justify-between gap-6 overflow-x-auto px-2 py-2">
          {buttons.map((btn, idx) => (
            <button key={idx} onClick={() => onFilterClick(btn.label)}>
              <div className="flex min-w-fit flex-col items-center justify-center place-self-center rounded-xl border border-gray-300 px-2 py-2 text-gray-700 transition hover:bg-gray-200">
                <Image
                  src={btn.icon}
                  alt={btn.label}
                  width={24}
                  height={24}
                  className="mb-1 object-contain"
                />
              </div>
              <span className="text-center text-xs">{btn.label}</span>
            </button>
          ))}
        </div>
      {/* )} */}
    </>
  );
};

export default ProjectFilterButtons;
