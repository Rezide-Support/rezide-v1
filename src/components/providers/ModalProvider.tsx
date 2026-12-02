"use client";
import React from "react";
import { AuthModal } from "../modal/AuthModal";
import { FilterModal } from "../modal/FilterModal";

export const ModalProvider = () => {
  const [isMounted, setIsMounted] = React.useState<boolean>(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <>
      <AuthModal />
      <FilterModal />
    </>
  );
};
