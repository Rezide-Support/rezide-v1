"use client";
import React from "react";
import { FilterForm } from "./components/FilterForm";

export const RentFilter = ({isModelOpen,setOpenModelFilter}:any) => {
  return <FilterForm active="rent" isModelOpen={isModelOpen} setOpenModelFilter={setOpenModelFilter}/>;
};
