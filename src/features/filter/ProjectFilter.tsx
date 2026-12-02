"use client";
import React from "react";
import { FilterForm } from "./components/FilterForm";
import { useAppSelector } from "@/lib/hooks";

export const ProjectFilter = ({isModelOpen,setOpenModelFilter}:any) => {
  const filterData = useAppSelector((state) => state.filterData);
  const active = filterData?.buttonActive;
  // console.log('active',active);
  return <FilterForm active={active} isModelOpen={isModelOpen} setOpenModelFilter={setOpenModelFilter}/>;
};
