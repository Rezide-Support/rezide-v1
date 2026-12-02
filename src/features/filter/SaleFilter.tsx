"use client";
import React from "react";
import { FilterForm } from "./components/FilterForm";

export const SaleFilter = ({isModelOpen,setOpenModelFilter}:any) => {
  return <FilterForm active="sale" isModelOpen={isModelOpen} setOpenModelFilter={setOpenModelFilter}/>;
};
