"use client";
import React from "react";
import { useAppSelector } from "@/lib/hooks";

import { Icon } from "@/components/elements/Icon";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AccountTab } from "@/components/elements/AccountTab";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Image from "next/image";
import { useGetUserByUserIdQuery } from "@/lib/slice/api/userApiSlice";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

// const CallUserDataFetchApi= (userInfo:any) =>{
//   if(!(userInfo?.data?.id)){
//     return undefined;
//   }
//   const { data: user, refetch } = useGetUserByUserIdQuery(userInfo?.data?.id, {
//     refetchOnMountOrArgChange: true,
//   });
//   return user;
// };
export const UserAction = () => {
  const [mounted, setMounted] = React.useState(false);
  const { userInfo } = useAppSelector((state) => state.auth);
  // const [user,setUser] = React.useState(undefined);
  // const fetchUserData = async()=>{
  //  const data = await CallUserDataFetchApi(userInfo);
  //  setUser(data);
  // };
  // React.useEffect(()=>{
  //   fetchUserData();
  // },[userInfo]);
  const { data: user, refetch } = useGetUserByUserIdQuery(userInfo?.data?.id, {
    skip: !userInfo?.data?.id,
    refetchOnMountOrArgChange: true,
  });

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="mr-1 flex items-center justify-between rounded-full border p-1 shadow-sm lg:mr-0">
        <div className="mr-2 rounded-full bg-[#D9D9D9] p-1.5 text-xs text-secondary-foreground" />
      </div>
    );
  }

  return (
    <>
      {userInfo ? (
        <Popover>
          <PopoverTrigger>
            <div className="mr-1 flex items-center justify-between rounded-full border p-1 shadow-sm lg:mr-0 hover:shadow-md">
              <div className="mr-2 rounded-full bg-[#D9D9D9] text-xs text-secondary-foreground">
                {/* {userInfo &&
                  `${userInfo?.data?.firstname.charAt(0)}${userInfo?.data?.lastname.charAt(0)}`} */}
                <Avatar className=" h-7 w-7">
                  {user?.image ? (
                    <>
                      <Image
                        src={`${user && `https://api.rezide.in/v1/admin/file/upload/` + user?.image}`}
                        alt=""
                        fill
                        priority
                      />
                    </>
                  ) : (
                    <AvatarFallback>
                      {user &&
                        `${user?.firstname.charAt(0)}${user?.lastname.charAt(0)}`}
                    </AvatarFallback>
                  )}
                </Avatar>
              </div>
              <Icon name="LuChevronDown" />
            </div>
          </PopoverTrigger>

          <PopoverContent align="end" className="rounded-md p-1" asChild>
            <ScrollArea className="max-h-[70vh]">
              <div className="max-h-[70vh]">
                <AccountTab />
              </div>
            </ScrollArea>
          </PopoverContent>
        </Popover>
      ) : (
        <>
          <Popover>
            <PopoverTrigger>
              <div className="mr-1 flex items-center justify-between rounded-full border p-1 px-2 shadow-sm lg:mr-0 hover:shadow-md">
                <Icon name="LuMenu" className="mr-2" />
                <div className="rounded-full bg-[#D9D9D9] p-1.5 text-xs text-secondary-foreground">
                  <Icon name="LuUser" />
                </div>
              </div>
            </PopoverTrigger>

            <PopoverContent align="end" className="rounded-md p-1" asChild>
              <ScrollArea className="max-h-[70vh]">
                <div className="max-h-[70vh]">
                  <nav>
                    <ul>
                      <li>
                        <Link
                          href={"?modal=signIn"}
                          className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                        >
                          Sign in
                        </Link>
                      </li>
                      <li>
                        <Separator />
                        <Link
                          href={"?modal=signUp"}
                          className="flex items-center gap-x-2 p-4 text-sm text-secondary-foreground hover:bg-secondary"
                        >
                          Sign up
                        </Link>
                      </li>
                    </ul>
                  </nav>
                </div>
              </ScrollArea>
            </PopoverContent>
          </Popover>
        </>
      )}
    </>
  );
};
