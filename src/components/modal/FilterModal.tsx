"use client";
import React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useAppStore, useAppSelector } from "@/lib/hooks";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { RentFilter } from "@/features/filter/RentFilter";
import { onClose, onOpen } from "@/lib/slice/filterSlice";
import { SaleFilter } from "@/features/filter/SaleFilter";
import { BuildingFilter } from "@/features/filter/BuildingFilter";
import { LocalityFilter } from "@/features/filter/LocalityFilter";
import {
  Expect,
  LifeStyle,
  Appeal,
  Market,
} from "@/features/locality/Locality";
import { ProjectFilter } from "@/features/filter/ProjectFilter";

export const FilterModal = () => {
  const store = useAppStore();
  const { isOpen } = useAppSelector((state) => state.filter);
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const pathname = usePathname();

  const params = new URLSearchParams(searchParams);
  const isRentFilter = params.get("modal") === "rentFilter";
  const isProjectFilter = params.get("modal") === "projectFilter";
  const isSaleFilter = params.get("modal") === "saleFilter";
  const isBuildingFilter = params.get("modal") === "buildingFilter";
  const isLocalityFilter = params.get("modal") === "localityFilter";
  const isExpect = params.get("modal") === "whatToExpect";
  const isStyle = params.get("modal") === "lifeStyle";
  const isAppeal = params.get("modal") === "unexpectedAppeal";
  const isMarket = params.get("modal") === "theMarket";

  React.useEffect(() => {
    if (isProjectFilter) {
      store.dispatch(onOpen());
    }

    if (isRentFilter) {
      store.dispatch(onOpen());
    }

    if (isSaleFilter) {
      store.dispatch(onOpen());
    }

    if (isBuildingFilter) {
      store.dispatch(onOpen());
    }

    if (isLocalityFilter) {
      store.dispatch(onOpen());
    }

    if (isExpect) {
      store.dispatch(onOpen());
    }

    if (isStyle) {
      store.dispatch(onOpen());
    }

    if (isAppeal) {
      store.dispatch(onOpen());
    }

    if (isMarket) {
      store.dispatch(onOpen());
    }
  }, [
    isProjectFilter,
    isRentFilter,
    isSaleFilter,
    isBuildingFilter,
    isLocalityFilter,
    isExpect,
    isStyle,
    isAppeal,
    isMarket,
    store,
  ]);

  return (
    <>
      {(isRentFilter ||
        isProjectFilter ||
        isSaleFilter ||
        isBuildingFilter ||
        isLocalityFilter ||
        isExpect ||
        isStyle ||
        isAppeal ||
        isMarket) && (
        <Dialog
          open={isOpen}
          onOpenChange={() => {
            store.dispatch(onClose());
            params.has("modal") ? params.delete("modal") : params;
            replace(`${pathname}?${params.toString()}`);
          }}
        >
          <DialogContent className="p-0 sm:max-w-[700px]">
            {isProjectFilter && <ProjectFilter />}
            {isRentFilter && <RentFilter />}
            {isSaleFilter && <SaleFilter />}
            {isBuildingFilter && <BuildingFilter />}
            {isLocalityFilter && <LocalityFilter />}
            {isExpect && <Expect />}
            {isStyle && <LifeStyle />}
            {isAppeal && <Appeal />}
            {isMarket && <Market />}
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};


// "use client";
// import React from "react";
// import { useRouter, usePathname, useSearchParams } from "next/navigation";
// import { useAppStore, useAppSelector } from "@/lib/hooks";

// import { Dialog, DialogContent } from "@/components/ui/dialog";
// import { RentFilter } from "@/features/filter/RentFilter";
// import { onClose, onOpen } from "@/lib/slice/filterSlice";
// import { SaleFilter } from "@/features/filter/SaleFilter";
// import { BuildingFilter } from "@/features/filter/BuildingFilter";
// import { LocalityFilter } from "@/features/filter/LocalityFilter";
// import {
//   Expect,
//   LifeStyle,
//   Appeal,
//   Market,
// } from "@/features/locality/Locality";
// import { ProjectFilter } from "@/features/filter/ProjectFilter";

// export const FilterModal = () => {
//   const store = useAppStore();
//   const { isOpen } = useAppSelector((state) => state.filter);
//   const searchParams = useSearchParams();
//   const { replace } = useRouter();
//   const pathname = usePathname();
//   const params = new URLSearchParams(searchParams);
//   const [isSaleFilter, setIsSaleFilter] = React.useState(params.get("modal") === "saleFilter");
//   const [isRentFilter, setIsRentFilter] = React.useState(params.get("modal") === "rentFilter");
//   const [isProjectFilter, setIsProjectFilter] = React.useState(params.get("modal") === "projectFilter");
//   const [isBuildingFilter, setIsBuildingFilter] = React.useState(params.get("modal") === "buildingFilter");
//   const [isLocalityFilter, setIsLocalityFilter] = React.useState(params.get("modal") === "localityFilter");
//   const [isExpect, setIsExpect] = React.useState(params.get("modal") === "whatToExpect");
//   const [isStyle, setIsStyle] = React.useState(params.get("modal") === "lifeStyle");
//   const [isAppeal, setIsAppeal] = React.useState(params.get("modal") === "unexpectedAppeal");
//   const [isMarket, setIsMarket] = React.useState(params.get("modal") === "theMarket");

//   React.useEffect(() => {
//     const modalTypes = [
//       "rentFilter",
//       "projectFilter",
//       "saleFilter",
//       "buildingFilter",
//       "localityFilter",
//       "whatToExpect",
//       "lifeStyle",
//       "unexpectedAppeal",
//       "theMarket",
//     ];
//     if (modalTypes.includes(params?.get("modal")??'')) {
//       store.dispatch(onOpen());
//     }
//   }, [params, store]);

//   React.useEffect(() => {
//     const modal = params.get("modal");
//     setIsSaleFilter(modal === "saleFilter");
//     setIsRentFilter(modal === "rentFilter");
//     setIsProjectFilter(modal === "projectFilter");
//     setIsBuildingFilter(modal === "buildingFilter");
//     setIsLocalityFilter(modal === "localityFilter");
//     setIsExpect(modal === "whatToExpect");
//     setIsStyle(modal === "lifeStyle");
//     setIsAppeal(modal === "unexpectedAppeal");
//     setIsMarket(modal === "theMarket");
//   }, [params]);  
//   // React.useEffect(() => {
//   //   // if (isProjectFilter) {
//   //   //   store.dispatch(onOpen());
//   //   // }

//   //   // if (isRentFilter) {
//   //   //   store.dispatch(onOpen());
//   //   // }

//   //   // if (params.get("modal") === "saleFilter") {
//   //     setIsSaleFilter(params.get("modal") === "saleFilter");
//   //   // }

//   //   // if (isBuildingFilter) {
//   //   //   store.dispatch(onOpen());
//   //   // }

//   //   // if (isLocalityFilter) {
//   //   //   store.dispatch(onOpen());
//   //   // }

//   //   // if (isExpect) {
//   //   //   store.dispatch(onOpen());
//   //   // }

//   //   // if (isStyle) {
//   //   //   store.dispatch(onOpen());
//   //   // }

//   //   // if (isAppeal) {
//   //   //   store.dispatch(onOpen());
//   //   // }

//   //   // if (isMarket) {
//   //   //   store.dispatch(onOpen());
//   //   // }
//   // }, [
//   //   params
//   // ]);
//   const debounceReplace = React.useCallback(
//     debounce((newPath : any) => replace(newPath), 300),
//     [replace]
//   );
//   const isAnyFilterOpen =
//   isRentFilter ||
//   isProjectFilter ||
//   isSaleFilter ||
//   isBuildingFilter ||
//   isLocalityFilter ||
//   isExpect ||
//   isStyle ||
//   isAppeal ||
//   isMarket;

//   return (
//     <>
//       {(isAnyFilterOpen) && (
//         <Dialog
//           open={isAnyFilterOpen}
//             onOpenChange={(_isOpen) => {
//               if (!_isOpen) {
//                 console.log(_isOpen)
//                 params.delete("modal");
//                 store.dispatch(onClose());
//                 replace(`${pathname}?${params.toString()}`);
//               }
//             }}
//         >
//           <DialogContent className="p-0 sm:max-w-[700px]">
//             {isProjectFilter && <ProjectFilter />}
//             {isRentFilter && <RentFilter />}
//             {isSaleFilter && <SaleFilter />}
//             {isBuildingFilter && <BuildingFilter />}
//             {isLocalityFilter && <LocalityFilter />}
//             {isExpect && <Expect />}
//             {isStyle && <LifeStyle />}
//             {isAppeal && <Appeal />}
//             {isMarket && <Market />}
//           </DialogContent>
//         </Dialog>
//       )}
//     </>
//   );
// };
// const debounce = (func : any, delay : any) => {
//   let timeout : any;
//   return (...args : any) => {
//     clearTimeout(timeout);
//     timeout = setTimeout(() => func(...args), delay);
//   };
// };

