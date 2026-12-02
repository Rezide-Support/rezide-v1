import * as React from "react";

import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { cn } from "@/lib/utils";
import { ScrollArea } from "../ui/scroll-area";
import { Input } from "../ui/input";
import { Icon } from "./Icon";
import { ReadonlyURLSearchParams, usePathname, useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { useDispatch } from "react-redux";
import { setisFocused } from "@/lib/slice/activeSlice";

export type Options = Record<"_id | name", any> & Record<string, any>;

export interface FormCheckboxProps
  extends React.ComponentPropsWithoutRef<typeof Checkbox> {
  options: Options[];
  label?: string;
  onValueChange?: (value: Options["_id"] | Options["_id"][]) => void;
  checkboxType?: "radio" | "checkbox";
  checkboxStyle?: "inline" | "stacked" | "button";
  // disabled?: boolean;
}

export const FormCheckbox = React.forwardRef<
  typeof Checkbox,
  FormCheckboxProps
>(
  (
    {
      options,
      label,
      onValueChange,
      checkboxType = "checkbox",
      checkboxStyle = "stacked",
      // disabled,
      ...props
    },
    ref
  ) => {
    const [value, setValue] = React.useState(
      checkboxType === "radio"
        ? options.find((option) => option.checked)?._id || ""
        : (options.filter((option) => option.checked) as Options[]) || []
    );

    const handleUnCheckedChange = (option: Options) => {
      if (checkboxType === "radio") {
        setValue(option._id);
        onValueChange?.(option._id);
      } else {
        setValue(value.filter((v: Options) => v._id !== option._id));
        onValueChange?.(
          value
            .filter((v: Options) => v._id !== option._id)
            .map((v: Options) => v._id)
        );
      }
    };

    const handleCheckedChange = (option: Options) => {
      if (checkboxType === "radio") {
        setValue([option]);
        onValueChange?.([option._id]);
      } else {
        setValue([...value, option]);
        onValueChange?.([...value, option].map((v) => v._id));
      }
    };

    // console.log('options:',options)

    if (checkboxType === "radio") {
      return (
        <RadioGroup
        // disabled={disabled}
          onValueChange={(checkedValue) => {
            setValue(checkedValue as Options["_id"]);
            onValueChange?.(checkedValue as Options["_id"]);
          }}
          defaultValue={value[0]?._id}
          // value={value[0]?._id}
          className={cn(
            checkboxStyle === "inline" && "flex flex-wrap items-center gap-x-3",
            checkboxStyle === "button" &&
              "flex flex-wrap items-center gap-y-2.5"
          )}
        >
          {options.map((option, index) => {
            const isChecked = value.includes(option._id);
            // console.log('option.disabled:',option.disabled)

            return (
              <React.Fragment key={index}>
                {checkboxStyle === "button" ? (
                  <div className="flex flex-wrap items-center">
                    <RadioGroupItem
                      value={option._id}
                      id={
                        option?.label
                          ? `${option?.label}-${option?._id}`
                          : option?._id
                      }
                      aria-checked={isChecked}
                      data-state={isChecked ? "checked" : "unchecked"}
                      disabled={option?.disabled}
                      className="peer hidden"
                    />
                    <Label
                      htmlFor={
                        option?.label
                          ? `${option?.label}-${option?._id}`
                          : option?._id
                      }
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-center rounded-full border border-border bg-transparent px-4 py-2.5 text-xs font-semibold text-primary",
                        isChecked &&
                          "peer-aria-checked:border-primary-foreground peer-aria-checked:bg-primary peer-aria-checked:text-primary-foreground",
                        option?.disabled && "cursor-not-allowed opacity-50"
                      )}
                    >
                      {/* {isChecked ? (
                        <Icon name="LuCheck" className="mr-1 h-4 w-4" />
                      ) : null} */}
                      {option.name}
                    </Label>
                  </div>
                ) : checkboxStyle === "inline" ? (
                  <div className="flex items-center space-x-1.5 space-y-0">
                    <RadioGroupItem
                      value={option._id}
                      id={
                        option?.label
                          ? `${option?.label}-${option?._id}`
                          : option?._id
                      }
                      disabled={option.disabled}
                    />
                    <Label
                      htmlFor={
                        option?.label
                          ? `${option?.label}-${option?._id}`
                          : option?._id
                      }
                      className="p-0"
                    >
                      {option.name}
                    </Label>
                  </div>
                ) : (
                  (!checkboxStyle || checkboxStyle === "stacked") && (
                    <div className="flex items-center space-x-3 space-y-0">
                      <RadioGroupItem
                        value={option._id}
                        id={
                          option?.label
                            ? `${option?.label}-${option?._id}`
                            : option?._id
                        }
                        disabled={option.disabled}
                      />
                      <Label
                        htmlFor={
                          option?.label
                            ? `${option?.label}-${option?._id}`
                            : option?._id
                        }
                        className="p-0"
                      >
                        {option.name}
                      </Label>
                    </div>
                  )
                )}
              </React.Fragment>
            );
          })}
        </RadioGroup>
      );
    }

    return (
      <>
        {!!label && <label> {label}</label>}
        {(options as Options[]).length > 0 ? (
          <div
            className={cn(
              checkboxStyle === "inline" &&
                "flex h-full flex-wrap items-center gap-x-3",
              checkboxStyle === "button" &&
                "flex flex-wrap items-center gap-x-2 gap-y-2.5"
            )}
          >
            {options.map((option, index) => {
              const isChecked = value.some(
                (v: Options) => v._id === option._id
              );
                // console.log('option.disabled:',option)
              return (
                <React.Fragment key={index}>
                  {(checkboxType === "checkbox" || !checkboxType) &&
                    (checkboxStyle === "button" ? (
                      <div className="flex flex-wrap items-center">
                        <Checkbox
                          id={
                            option?.label
                              ? `${option?.label}-${option?._id}`
                              : option?._id
                          }
                          checked={isChecked}
                          onCheckedChange={(checked) =>
                            checked
                              ? handleCheckedChange(option)
                              : handleUnCheckedChange(option)
                          }
                          className="peer hidden"
                          aria-disabled={option?.disabled}
                          disabled={option?.disabled}
                          {...props}
                        />
                        <Label
                          htmlFor={
                            option?.label
                              ? `${option?.label}-${option?._id}`
                              : option?._id
                          }
                          className={cn(
                            "flex w-full cursor-pointer items-center justify-center rounded-full border border-border bg-transparent px-4 py-2.5 text-xs font-semibold text-primary",
                            isChecked &&
                              "peer-aria-checked:border-primary-foreground peer-aria-checked:bg-primary peer-aria-checked:text-primary-foreground",
                            option.disabled && "cursor-not-allowed opacity-50"
                          )}
                        >
                          {option.name}
                        </Label>
                      </div>
                    ) : checkboxStyle === "inline" ? (
                      <div className="flex items-center space-x-1.5 space-y-0">
                        <Checkbox
                          id={
                            option?.label
                              ? `${option?.label}-${option?._id}`
                              : option?._id
                          }
                          checked={isChecked}
                          onCheckedChange={(checked) =>
                            checked
                              ? handleCheckedChange(option)
                              : handleUnCheckedChange(option)
                          }
                          disabled={option.disabled}
                          {...props}
                        />
                        <Label
                          htmlFor={
                            option?.label
                              ? `${option?.label}-${option?._id}`
                              : option?._id
                          }
                          className="text-xs font-normal"
                          aria-disabled={option.disabled}
                        >
                          {option?.name}
                        </Label>
                      </div>
                    ) : (
                      (!checkboxStyle || checkboxStyle === "stacked") && (
                        <div className="mb-4 flex items-center gap-[1px] space-x-3 space-y-0 px-2">
                          <Checkbox
                            id={
                              option?.label
                                ? `${option?.label}-${option?._id}`
                                : option?._id
                            }
                            checked={isChecked}
                            onCheckedChange={(checked) =>
                              checked
                                ? handleCheckedChange(option)
                                : handleUnCheckedChange(option)
                            }
                            disabled={option.disabled}
                            aria-disabled={option.disabled}
                            {...props}
                          />
                          <Label
                            htmlFor={
                              option?.label
                                ? `${option?.label}-${option?._id}`
                                : option?._id
                            }
                            className="cursor-pointer text-xs font-normal"
                            aria-disabled={option.disabled}
                          >
                            {option?.name}
                          </Label>
                        </div>
                      )
                    ))}
                </React.Fragment>
              );
            })}
          </div>
        ) : (
          <p>No options available</p>
        )}
      </>
    );
  }
);
FormCheckbox.displayName = "FormCheckbox";

{
  /* <div
  key={index}
  ref={ref as any}
  className="flex items-center gap-4 border-b border-[#EAEAEA] p-3"
>
  <Checkbox
    id={option?.label ? `${option?.label}-${option?._id}` : option?._id}
    checked={isChecked}
    onCheckedChange={(checked) =>
      checked ? handleCheckedChange(option) : handleUnCheckedChange(option)
    }
    {...props}
  />
  <Label htmlFor={option?._id} className="text-xs font-normal">
    {option?.name}
  </Label>
</div>; */
}

export type SearchOption = Record<"name | source", any> & Record<string, any>;

export interface FormSearchProps {
  focused?:boolean
  keywords: SearchOption[];
  inputValue: string;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
  onValueChange?: (value: string | string[]) => void;
  searchParams?: ReadonlyURLSearchParams;
  prefixIcon?: boolean;
  isLoading?: boolean;
  className?: string;
  placeholder?: string;
  developer?: boolean;
}

export const FormSearch = React.forwardRef<
  React.ComponentPropsWithoutRef<typeof Input>,
  FormSearchProps
>(
  (
    {
      focused,
      keywords,
      inputValue,
      setInputValue,
      onValueChange,
      searchParams,
      prefixIcon,
      isLoading,
      className,
      developer = false,
      placeholder
    },
    ref
  ) => {
    const { push } = useRouter();
    const inputRef = React.useRef<HTMLInputElement>(null);
    const params = new URLSearchParams(searchParams?.toString());
    // const focused=useSelector((state)=>)
  const focus = useSelector((state: RootState) => state.activeTab.isFocused);
  const pathname=usePathname()
  const dispatch=useDispatch();
  React.useEffect(()=>{

    if (focus && inputRef.current) {
      inputRef.current.focus();
    }
    if(pathname==='/find-property/buildings'||pathname==='/find-property/locality'){
      dispatch(setisFocused(false))

    }


    console.log(focus);
  },[focus, pathname])


    const queryParams = params.get("searchQuery")?.split(",");

    const [open, setOpen] = React.useState(false);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
      setInputValue(e.target.value);
      setOpen(true);
    };

    const handleReset = () => {
      setInputValue("");
      if (params.has("searchQuery")) {
        params.delete("searchQuery");
        push(`?${params.toString()}`);
      }
    };

    const handleClick = (item: SearchOption) => {
      // Array of search queries
      const searchQuery = params.get("searchQuery");
      const searchQueries = searchQuery ? searchQuery.split(",") : [];
      const isQueryExists = searchQueries.includes(item.name);

      if (searchQueries.length <= 3 && !isQueryExists) {
        searchQueries.push(item.name);
      }

      onValueChange?.(searchQueries);
      // params.set("searchQuery", searchQueries.join(","));
      // push(`?${params.toString()}`);
      setInputValue("");
    };

    return (
      <div className="relative w-[calc(100%-4px)] lg:w-full">
        <div className={` rounded ${prefixIcon && "focus:outline-none" }`}>
          {prefixIcon && (
            <div className="absolute left-1  top-0 flex h-full items-center justify-center pl-2">
              <Icon name="LuSearch" className="h-4 w-4 text-input stroke-gray-500" />
            </div>
          )}
          <Input
             ref={inputRef}
            type="text"
            // autoFocus={focus}
            value={inputValue}
            onChange={handleSearch}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 200)}
            placeholder={placeholder || "Search by developer, project name or location"}
            disabled={
              !Array.isArray(queryParams) || queryParams?.length < 3
                ? false
                : true
            }
            className={cn(
              "h-10 w-full rounded bg-white p-2  text-xs font-normal text-[#6D6D6D] focus:outline-none  lg:text-sm",
              prefixIcon && "pl-10",
              Array.isArray(queryParams) &&
                queryParams?.length > 2 &&
                "bg-secondary disabled:cursor-not-allowed",
              className
            )}
          />
          {inputValue.length > 0 && (
            <Button
              type="button"
              variant={"ghost"}
              size={"icon"}
              className="absolute right-0 top-0 flex h-full w-12 items-center justify-center"
              onClick={handleReset}
            >
              <Icon name="LuX" className="h-4 w-4 text-primary" />
            </Button>
          )}
        </div>

        {isLoading ? (
          <Skeleton className="absolute left-0 top-0 h-full w-full" />
        ) : (
          <div
            className={cn(
              "invisible absolute top-[3.2rem] z-50 w-[332px] rounded-md bg-white opacity-0 shadow-lg transition",
              open && "visible opacity-100"
            )}
          >
            <ScrollArea className="scroll  no-scrollbar max-h-56 w-full overflow-y-auto rounded-md border">
              <div className="grid">
                {keywords.length > 0 && inputValue.length > 2 ? (
                  <div className="dropdown-content">
                    {keywords.map((item: any, index: number) => (
                      <div
                        key={index}
                        className="flex cursor-pointer items-center justify-between border-b border-[#EAEAEA] px-4 py-3 text-sm hover:bg-[#F7F7F7]"
                        onClick={() => handleClick(item)}
                      >
                        <span className="text-sm font-medium">
                          {item?.name}
                        </span>
                        <p className="text-xs capitalize text-muted-foreground">
                          {item?.source}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4">
                    <p className="text-xs">You can enter</p>
                    <ul className="mt-3 space-y-3">
                      <li className="flex items-center gap-x-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                          <Icon
                            name="LuMapPin"
                            className="h-4 w-4 text-primary-foreground"
                          />
                        </div>
                        <span className="text-sm text-muted-foreground">
                          Area (i.e. Goregaon, Andheri)
                        </span>
                      </li>
                      <li className="flex items-center gap-x-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                          <Icon
                            name="LuNavigation"
                            className="h-4 w-4 text-primary-foreground"
                          />
                        </div>
                        <span className="text-sm text-muted-foreground">
                          Locality (i.e. JVLR, Powai)
                        </span>
                      </li>
                      <li className="flex items-center gap-x-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                          <Icon
                            name="LuBuilding"
                            className="h-4 w-4 text-primary-foreground"
                          />
                        </div>
                        <span className="text-sm text-muted-foreground">
                          Building (i.e. Oberoi Splendor)
                        </span>
                      </li>
                      {developer && (
                        <li className="flex items-center gap-x-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                            <Icon
                              name="LuBuilding"
                              className="h-4 w-4 text-primary-foreground"
                            />
                          </div>
                          <span className="text-sm text-muted-foreground">
                            Developer (i.e Oberoi, Kalpataru)
                          </span>
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        )}
      </div>
    );
  }
);
FormSearch.displayName = "FormSearch";
