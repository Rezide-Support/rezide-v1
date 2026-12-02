"use client";
import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import Section from "@/components/elements/Section";
import Sidebar from "./Sidebar";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/lib/hooks";
import { useRouter } from "next/navigation";
import Home from "../home/Home";
import Loader from "@/components/elements/Loader";

interface DashboardProps {
  children?: React.ReactNode;
  className?: string;
}

const Dashboard = ({ children, className }: DashboardProps) => {
  const { userInfo } = useAppSelector((state) => state.auth);
  // Check if user info exists to determine if the user is logged in
  const isLoggedIn = userInfo !== null;
  const path = usePathname();
  const { replace } = useRouter();
  const router = useRouter();

  useEffect(() => {
    if (isLoggedIn) {
      // Redirect to dashboard if logged in
      replace(path);
    } else {
      // Redirect to home page if not logged in
      router.push(`/`);
    }
  }, [isLoggedIn, replace, path, router]);
  return (
    <>
      {isLoggedIn ? (
        <Section className={cn(className)}>
          <div className="flex justify-between gap-0 lg:gap-8">
            <Sidebar />
            <div className="h-[100%] w-full lg:w-[75%]">{children}</div>
          </div>
        </Section>
      ) : (
        <Loader />
      )}
    </>
  );
};

export default Dashboard;
