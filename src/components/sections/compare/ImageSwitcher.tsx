"use client";
import React, { useState } from "react";
import Image from "next/image";
import { TableCell } from "@/components/ui/table";
import { Icon } from "@/components/elements/Icon";
import { Switch } from "@/components/ui/switch";
import LightBox from "@/components/modal/LightBox";
import LightBoxSlider from "@/components/modal/LightBoxSlider";
import { Button } from "@/components/ui/button";
interface ImageSwitcherProps {
  day_1?: any;
  day_2?: any;
  day_3?: any;
  night_1?: any;
  night_2?: any;
  night_3?: any;
  data?: any;
  label?: string;
}

const ImageSwitcher = ({
  day_1,
  day_2,
  day_3,
  night_1,
  night_2,
  night_3,
  data,
  label,
}: ImageSwitcherProps) => {
  const [isAirplaneMode, setIsAirplaneMode] = useState<boolean>(false);

  const handleSwitchChange = () => {
    setIsAirplaneMode(!isAirplaneMode);
  };

  const day_one = day_1 && day_1?.filter((item: any) => item?.label === label);
  const day_two = day_2 && day_2?.filter((item: any) => item?.label === label);
  const day_three =
    day_3 && day_3?.filter((item: any) => item?.label === label);

  const night_one =
    night_1 && night_1?.filter((item: any) => item?.label === label);
  const night_two =
    night_2 && night_2?.filter((item: any) => item?.label === label);
  const night_three =
    night_3 && night_3?.filter((item: any) => item?.label === label);

  return (
    <>
      {((day_one && day_one[0]) ||
        (day_two && day_two[0]) ||
        (day_three && day_three[0])) && (
        <>
          <TableCell className="border text-center">
            <div className="flex items-center justify-center">
              <div>
                {label}
                <div className="mt-1 flex items-center justify-center space-x-2">
                  <Icon name="LuSun" />
                  <Switch
                    id="airplane-mode"
                    checked={isAirplaneMode}
                    onCheckedChange={handleSwitchChange}
                  />
                  <Icon name="LuMoon" />
                </div>
              </div>
              <div>
                {!isAirplaneMode ? (
                  <LightBoxSlider
                    imageOne={`${day_one && day_one[0]?.url ? `https://api.rezide.in/v1/admin/file/upload/${day_one[0]?.url}` : `/assets/image/empty.gif`}`}
                    imageTwo={`${day_two && day_two[0]?.url ? `https://api.rezide.in/v1/admin/file/upload/${day_two[0]?.url}` : `/assets/image/empty.gif`}`}
                    imageThree={`${day_three && day_three[0]?.url ? `https://api.rezide.in/v1/admin/file/upload/${day_three[0]?.url}` : `/assets/image/empty.gif`}`}
                  >
                    <Button type="button" variant={"link"}>
                      <Icon name="LuBox" className="h-5 w-5" />
                    </Button>
                  </LightBoxSlider>
                ) : (
                  <LightBoxSlider
                    imageOne={`${night_one && night_one[0]?.url ? `https://api.rezide.in/v1/admin/file/upload/${night_one[0]?.url}` : `/assets/image/placeholder.png`}`}
                    imageTwo={`${night_two && night_two[0]?.url ? `https://api.rezide.in/v1/admin/file/upload/${night_two[0]?.url}` : `/assets/image/placeholder.png`}`}
                    imageThree={`${night_three && night_three[0]?.url ? `https://api.rezide.in/v1/admin/file/upload/${night_three[0]?.url}` : `/assets/image/placeholder.png`}`}
                  >
                    <Button type="button" variant={"link"}>
                      <Icon name="LuBox" className="h-5 w-5" />
                    </Button>
                  </LightBoxSlider>
                )}
              </div>
            </div>
          </TableCell>
          {data[0] && (
            <TableCell className="border">
              {!isAirplaneMode ? (
                <>
                  {day_one && day_one[0] ? (
                    <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                      <Image
                        src={`${
                          day_one[0]
                            ? `https://api.rezide.in/v1/admin/file/upload/${day_one[0]?.url}`
                            : `/assets/image/empty.gif`
                        }`}
                        width={168}
                        height={94}
                        alt=""
                        priority
                        className="m-auto h-[150px] w-full lg:h-[200px]"
                      />
                      <div className="absolute right-0 top-0">
                        <LightBox
                          image={`https://api.rezide.in/v1/admin/file/upload/${day_one[0]?.url}`}
                        >
                          <Button
                            type="button"
                            variant={"link"}
                            className="text-white"
                          >
                            <Icon
                              name="LuBox"
                              className="h-5 w-5 fill-white text-white"
                            />
                          </Button>
                        </LightBox>
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                      <Image
                        src={`/assets/image/empty.gif`}
                        width={168}
                        height={94}
                        alt=""
                        priority
                        className="m-auto h-[150px] w-full lg:h-[200px]"
                      />
                    </div>
                  )}
                </>
              ) : (
                <>
                  {night_one && night_one[0] ? (
                    <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                      <Image
                        src={`${
                          night_one[0]
                            ? `https://api.rezide.in/v1/admin/file/upload/${night_one[0]?.url}`
                            : `/assets/image/placeholder.png`
                        }`}
                        width={168}
                        height={94}
                        alt=""
                        priority
                        className="m-auto h-[150px] w-full lg:h-[200px]"
                      />
                      <div className="absolute right-0 top-0">
                        <LightBox
                          image={`https://api.rezide.in/v1/admin/file/upload/${night_one[0]?.url}`}
                        >
                          <Button
                            type="button"
                            variant={"link"}
                            className="text-white"
                          >
                            <Icon
                              name="LuBox"
                              className="h-5 w-5 fill-white text-white"
                            />
                          </Button>
                        </LightBox>
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                      <Image
                        src={`/assets/image/placeholder.png`}
                        width={168}
                        height={94}
                        alt=""
                        priority
                        className="m-auto h-[150px] w-full lg:h-[200px]"
                      />
                    </div>
                  )}
                </>
              )}
            </TableCell>
          )}
          {data[1] && (
            <TableCell className="border">
              {!isAirplaneMode ? (
                <>
                  {day_two && day_two[0] ? (
                    <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                      <Image
                        src={`${
                          day_two[0]
                            ? `https://api.rezide.in/v1/admin/file/upload/${day_two[0]?.url}`
                            : `/assets/image/empty.gif`
                        }`}
                        width={168}
                        height={94}
                        alt=""
                        priority
                        className="m-auto h-[150px] w-full lg:h-[200px]"
                      />
                      <div className="absolute right-0 top-0">
                        <LightBox
                          image={`https://api.rezide.in/v1/admin/file/upload/${day_two[0]?.url}`}
                        >
                          <Button
                            type="button"
                            variant={"link"}
                            className="text-white"
                          >
                            <Icon
                              name="LuBox"
                              className="h-5 w-5 fill-white text-white"
                            />
                          </Button>
                        </LightBox>
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                      <Image
                        src={`/assets/image/empty.gif`}
                        width={168}
                        height={94}
                        alt=""
                        priority
                        className="m-auto h-[150px] w-full lg:h-[200px]"
                      />
                    </div>
                  )}
                </>
              ) : (
                <>
                  {night_two && night_two[0] ? (
                    <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                      <Image
                        src={`${
                          night_two[0]
                            ? `https://api.rezide.in/v1/admin/file/upload/${night_two[0]?.url}`
                            : `/assets/image/placeholder.png`
                        }`}
                        width={168}
                        height={94}
                        alt=""
                        priority
                        className="m-auto h-[150px] w-full lg:h-[200px]"
                      />
                      <div className="absolute right-0 top-0">
                        <LightBox
                          image={`https://api.rezide.in/v1/admin/file/upload/${night_two[0]?.url}`}
                        >
                          <Button
                            type="button"
                            variant={"link"}
                            className="text-white"
                          >
                            <Icon
                              name="LuBox"
                              className="h-5 w-5 fill-white text-white"
                            />
                          </Button>
                        </LightBox>
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                      <Image
                        src={`/assets/image/placeholder.png`}
                        width={168}
                        height={94}
                        alt=""
                        priority
                        className="m-auto h-[150px] w-full lg:h-[200px]"
                      />
                    </div>
                  )}
                </>
              )}
            </TableCell>
          )}
          {data[2] && (
            <TableCell className="border">
              {!isAirplaneMode ? (
                <>
                  {day_three && day_three[0] ? (
                    <div className="relative h-[200px] w-full overflow-hidden">
                      <Image
                        src={`${
                          day_three[0]
                            ? `https://api.rezide.in/v1/admin/file/upload/${day_three[0]?.url}`
                            : `/assets/image/empty.gif`
                        }`}
                        width={168}
                        height={94}
                        alt=""
                        priority
                        className="m-auto h-[150px] w-full lg:h-[200px]"
                      />
                      <div className="absolute right-0 top-0">
                        <LightBox
                          image={`https://api.rezide.in/v1/admin/file/upload/${day_three[0]?.url}`}
                        >
                          <Button
                            type="button"
                            variant={"link"}
                            className="text-white"
                          >
                            <Icon
                              name="LuBox"
                              className="h-5 w-5 fill-white text-white"
                            />
                          </Button>
                        </LightBox>
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                      <Image
                        src={`/assets/image/empty.gif`}
                        width={168}
                        height={94}
                        alt=""
                        priority
                        className="m-auto h-[150px] w-full lg:h-[200px]"
                      />
                    </div>
                  )}
                </>
              ) : (
                <>
                  {day_three && day_three[0] ? (
                    <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                      <Image
                        src={`${
                          day_three[0]
                            ? `https://api.rezide.in/v1/admin/file/upload/${day_three[0]?.url}`
                            : `/assets/image/placeholder.png`
                        }`}
                        width={168}
                        height={94}
                        alt=""
                        priority
                        className="m-auto h-[150px] w-full lg:h-[200px]"
                      />
                      <div className="absolute right-0 top-0">
                        <LightBox
                          image={`https://api.rezide.in/v1/admin/file/upload/${day_three[0]?.url}`}
                        >
                          <Button
                            type="button"
                            variant={"link"}
                            className="text-white"
                          >
                            <Icon
                              name="LuBox"
                              className="h-5 w-5 fill-white text-white"
                            />
                          </Button>
                        </LightBox>
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-[150px] w-full overflow-hidden lg:h-[200px]">
                      <Image
                        src={`/assets/image/placeholder.png`}
                        width={168}
                        height={94}
                        alt=""
                        priority
                        className="m-auto h-[150px] w-full lg:h-[200px]"
                      />
                    </div>
                  )}
                </>
              )}
            </TableCell>
          )}
        </>
      )}
    </>
  );
};

export default ImageSwitcher;
