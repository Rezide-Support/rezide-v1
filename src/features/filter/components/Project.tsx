import React, { useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { updateFilterData } from "@/lib/slice/filterFormSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { useGetListingFilterCounterQuery } from "@/lib/slice/api/listingApiSlice";
import {
  AgeOfBuildingData,
  BalconiesData,
  BathroomData,
  BuildingTypeData,
  ListingWithData,
  MainDoorExitdirectionData,
  ParkingData,
  PreferedApartmentData,
  PropertyTypeData,
  RentData,
  SaleData,
  SaleMaxBudget,
  SaleMinBudget,
  TimeOnRezideData,
  bhkData,
  configurationType,
  floorRangeData,
  furnishingData,
  newlLaunched,
  projectAges,
  projectOptions,
  projectType,
  readyToMove,
  underConstruction,
  unitType,
} from "@/data/GetData";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import {
  FormCheckbox,
  FormSearch,
  Options,
} from "@/components/elements/FormElements";
import {
  useGetLocalitySearchQuery,
  useGetProjectsByFiltersCountQuery,
  useGetProjectsByFiltersQuery,
} from "@/lib/slice/api/projectApiSlice";
import { useRouter, useSearchParams } from "next/navigation";
import { Icon } from "@/components/elements/Icon";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { FilterBadge } from "@/components/elements/SearchBar";
import { filterData } from "@/data/Data";
import { Select, SelectItem, SelectValue, SelectContent, SelectTrigger } from "@/components/ui/select";

export const formatPrice = (num: any) => {
  const formattedValue = num.replace(/,/g, "");
  return formattedValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};
interface RentProps {
  searchParams?: any;
  className?: string;
  active?: string;
}

const SaleminArea = [
  // { _id: "100", name: "100" },
  { _id: "250", name: "250" },
  { _id: "300", name: "300" },
  { _id: "400", name: "400" },
  { _id: "500", name: "500" },
  { _id: "1000", name: "1000" },
  { _id: "1500", name: "1500" },
  { _id: "2000", name: "2000" },
  { _id: "3000", name: "3000" },
  { _id: "4000", name: "4000" },
  { _id: "5000", name: "5000" },
  // { _id: "10000", name: "10000" },
  // { _id: "25000", name: "25000" },
];

const SalemaxArea = [
  // { _id: "100", name: "100" },
  { _id: "250", name: "250" },
  { _id: "300", name: "300" },
  { _id: "400", name: "400" },
  { _id: "500", name: "500" },
  { _id: "1000", name: "1000" },
  { _id: "1500", name: "1500" },
  { _id: "2000", name: "2000" },
  { _id: "3000", name: "3000" },
  { _id: "4000", name: "4000" },
  { _id: "5000", name: "5000" },
  { _id: "10000", name: "10000" },
  // { _id: "25000", name: "25000" },
  // { _id: "50000", name: "50000" },
];

const formatAreas = (number: number): string => {
  const sqM = (number * 0.092903).toFixed(2);
  return `${number.toLocaleString('en-IN')} sq. ft`;
};


const Project = ({
  className,
  searchParams: queryParams,
  active,
}: RentProps) => {
  const [projectAge, setProjectAge] = React.useState<string[]>();
  const [newP, setNewP] = React.useState<string[]>([]);
  const [uc, setUC] = React.useState<string[]>([]);
  const [rtm, setRTM] = React.useState<string[]>([]);
  const [projectTypess, setProjectTypess] = React.useState<string[]>([]);
  const [searchQueries, setSearchQueries] = React.useState<any[]>([]);
  const [unitTypes, setUnitTypes] = React.useState<string[]>([]);
  const [bhks, setBhks] = React.useState<string[]>([]);
  const [minBudgets, setMinBudget] = React.useState<string | null>(null);;
  const [maxBudgets, setMaxBudget] = React.useState<string | null>(null);;
  const [minAreas, setMinArea] = React.useState<string | null>(null);;
  const [maxAreas, setMaxArea] = React.useState<string | null>(null);
  const [projectNamesLocalitiesSubRegions, setProjectNamesLocalitiesSubRegions]=React.useState<string[]>([])
  const [selectedbudget, setSelectedbudget]=React.useState<string[]>([])
  const [selectedArea, setSelectedArea]=React.useState<string[]>([])
  const [Views, setViews]=React.useState<string[]>([])
  const [projectWithOption, setProjectWithOption]=React.useState<string[]>([])

  const dispatch = useAppDispatch();

  const { push } = useRouter();

  const isDesktop = useMediaQuery("(min-width: 992px)");

  const params = useSearchParams();

  const filters: Record<string, any[]> = {}; // Add index signature to allow indexing with a string

  Array.from(params.entries()).forEach(([key, value]) => {
    (filters as any)[key] = value.split(",");
  });

  
  const filterData = useAppSelector((state) => state.filterData);

  console.log('project_with',filterData);
  
  // console.log(filterData,filters)
  const project_age = useMemo(() => filterData?.project_age ? filterData?.project_age : [], [filterData]);
  const sort_by = useMemo(() => filterData?.sortBy ? filterData?.sortBy : undefined, [filterData]);

  const {
    page,
    pageSize,
    searchQuery,
    bhk,
    project_names_localities_subRegions,
    // project_age,
    views,
    selectedBudget,

    project_new,
    project_uc,
    project_rtm,
    project_type,
    building_type,
    minBudget,
    maxBudget,
    minArea,
    maxArea,
    region,
    sub_region,
    locality,
    project_with,
    city
  } = filters;

  console.log('filters',filters)

  const pageNo = searchQuery ? 1 : Number(page ? page : 1); //default 1
  const pageSizes = Number(pageSize ? pageSize : 9); //default 9

  // Initialize the arrays
  let searchQueryArray: Element[] = [];
  if (searchQuery) {
    if (page) {
      const pageParam = new URLSearchParams();
      pageParam.delete("page");
    }

    // Check if searchQuery is an object and convert it to an array of its values if it is
    if (typeof searchQuery === "object") {
      searchQueryArray = Object.values(searchQuery);
    } else {
      // Handle other cases accordingly
      // For example, if searchQuery is not an object, you might want to handle it differently
    }
  }
console.log('searchQury',searchQuery);
  const regions: Element[] = region ? region : [];
  const sub_regions: Element[] = sub_region ? sub_region : [];
  const localitys: Element[] = locality ? locality : [];

  const singleFilter =
    localitys.length > 0
      ? localitys
      : sub_regions.length > 0
        ? sub_regions
        : regions;

  // Merge the arrays into one
  const mergedArray: Element[] = [
    ...searchQueryArray,
    ...project_names_localities_subRegions||[],
    // ...locality,
    // ...region,
    // ...sub_region,
  ];

  const budgetMin = minBudget?.[0];
  const budgetMax = maxBudget?.[0];

  const areaMin = minArea?.[0];
  const areaMax = maxArea?.[0];

  // Filters
  const projectTypes = projectType.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: project_type?.includes(item._id),
    };
  });

  const ucs = underConstruction.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: project_uc?.includes(item._id),
    };
  });

  const rtms = readyToMove.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: project_rtm?.includes(item._id),
    };
  });

  const unit_types = unitType.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: building_type?.includes(item._id),
    };
  });
  // console.log('unit_types',unit_types)

  const bedrooms = configurationType.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: bhk?.includes(item._id),
    };
  });
  const projectWithOptions = projectOptions.map((item: Record<string, any>) => {
    return {
      ...item,
      checked: project_with?.includes(item._id),
    };
  });
  // const searchQuery = param.searchQuery ? param.searchQuery : undefined;

  const paramsNew = new URLSearchParams(queryParams?.toString());
  // console.log(`queryParams`,queryParams)
  const handleRemoveFilter = (id: string, key: string) => {
    const newFilters = filters[key]?.filter((item) => item !== id);
    if (newFilters) {
      if (newFilters.length === 0) {
        paramsNew.delete(key);
      } else {
        paramsNew.set(key, newFilters.join(","));
      }
      push(`?${paramsNew.toString()}`);
    }
  };

  React.useEffect(() => {
    console.log('searchqry',searchQuery);
    setSearchQueries((prevState) =>
      Array.isArray(searchQuery) ? searchQuery : prevState
    );
    setNewP((prevState) =>
      Array.isArray(project_new) ? project_new : prevState
    );
    setUC((prevState) => (Array.isArray(project_uc) ? project_uc : prevState));
    setRTM((prevState) =>
      Array.isArray(project_rtm) ? project_rtm : prevState
    );
    setProjectNamesLocalitiesSubRegions((prevState) =>
      Array.isArray(project_names_localities_subRegions)
        ? project_names_localities_subRegions
        : prevState
    );
    setSelectedbudget((prevState) =>
      Array.isArray(selectedBudget) ? selectedBudget : prevState
    );
    setViews((prevState) => (Array.isArray(views) ? views : prevState));
    setBhks((prevState) => (Array.isArray(bhk) ? bhk : prevState));
    setMinBudget((prevState) => (budgetMin ? budgetMin : prevState));
    setMaxBudget((prevState) => (budgetMax ? budgetMax : prevState));
    setProjectTypess((prevState) =>
      Array.isArray(project_type) ? project_type : prevState
    );
    setUnitTypes((prevState) =>
      Array.isArray(building_type) ? building_type : prevState
    );
    setMinArea(areaMin);
    setProjectWithOption((prevState:any) => (Array.isArray(project_with) ? project_with : prevState))
    setMaxArea(areaMax);
  }, [
    // searchQuery, project_new, project_uc, project_rtm, bhk, budgetMin, budgetMax, project_type, areaMin, areaMax
  ]);

  //Budget
  const minBudgetChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMinBudget(event.target.value);
  };

  const maxBudgetChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMaxBudget(event.target.value);
  };

  //Area
  const minAreaChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMinArea(event.target.value);
  };

  const maxAreaChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMaxArea(event.target.value);
  };

  const filterProjectData = {
    page: pageNo,
    pageSize: pageSizes,
    regions: regions,
    project_names_localities_subRegions:mergedArray,
    views,
    selectedBudget,
    project_age, //Type String Array //["New Launch","Under construction","Ready to Move"]
    under_construction: uc, //Type String Array //Options ["< 1 Year","1 Year","2 Years","3 Years","> 3 Years"]
    ready_to_move: rtm, //Type String Array //Options ["< 1 Year","1 to 3 Years","3 to 5 Years","5 to 10 Years","10 to 20 Years","> 20 Years"]
    project_type: projectTypess, //Type String Array //Options ["650c671ba3021fab1835c038"//Gated Amenities,"650c6732a3021fab1835c045"//Standalone,"65320fb5d47054bedb0a9c28"//Gated No Amenities,"655ca24bce88a45e413f05bc"//Standalone Amenities]
    bhks: bhks, //Type String Array //["1 BHK", "1.5 BHK", "2 BHK", "2.5 BHK", "3 BHK", "3.5 BHK", "4 BHK", "4.5 BHK", "5 BHK", "5+ BHK", "Studio"]
    building_type: unitTypes,
      ...(minBudgets !==null && { budget_min: minBudgets }),
      ...(maxBudgets !==null && { budget_max: maxBudgets }),
      ...(minAreas !==null && { area_min: minAreas }),
      ...(maxAreas !==null && { area_max: maxAreas }),
    sortBy: sort_by?.toString(),
    ids: [], // for specific project ids
    project_with:projectWithOption,
    ...(city && { city }),

  };

  const { data: getProjects, isLoading } = useGetProjectsByFiltersCountQuery(
    filterProjectData,
    { refetchOnMountOrArgChange: true }
  );

  const projects = getProjects ? getProjects.data : [];
  const total = getProjects ? getProjects.result_count : "";

  // Search Query
  // const [inputValue, setInputValue] = React.useState("");
  // const {
  //   data: getProjects,
  //   isFetching: fetchingData,
  //   isLoading: loadingData,
  // } = useGetLocalitySearchQuery(inputValue);

  // const projects = getProjects !== undefined ? getProjects.result : "";

  React.useEffect(() => {
    console.log('filterDataStore',{
      page: 1,
      pageSize: 9,
      project_age, 
      views,
      selectedBudget,
      project_names_localities_subRegions,
      searchQuery: searchQueries ? searchQueries : undefined,
      project_names_localities: searchQueries ? searchQueries : undefined,
      project_new: newP.length > 0 ? newP : undefined,
      project_uc: uc.length > 0 ? uc : undefined,
      project_rtm: rtm.length > 0 ? rtm : undefined,
      project_type: projectTypess.length > 0 ? projectTypess : undefined,
      bhk: bhks.length > 0 ? bhks : undefined,
      building_type: unitTypes.length > 0 ? unitTypes : undefined,
      minBudget: minBudgets ? minBudgets.replace(/,/g, "") : undefined,
      maxBudget: maxBudgets ? maxBudgets.replace(/,/g, "") : undefined,
      ...(minAreas !==null && { minArea: minAreas }),
      ...(maxAreas !==null && { maxArea: maxAreas }),
      buttonActive: active,
      total_result: total,
      project_with: projectWithOption,
      city: city ? city : undefined
    });
    dispatch(updateFilterData({
      page: 1,
      pageSize: 9,
      project_age, 
      selectedBudget,
      views,
      project_names_localities_subRegions,
      searchQuery: searchQueries ? searchQueries : undefined,
      project_names_localities: searchQueries ? searchQueries : undefined,
      project_new: newP.length > 0 ? newP : undefined,
      project_uc: uc.length > 0 ? uc : undefined,
      project_rtm: rtm.length > 0 ? rtm : undefined,
      project_type: projectTypess.length > 0 ? projectTypess : undefined,
      bhk: bhks.length > 0 ? bhks : undefined,
      building_type: unitTypes.length > 0 ? unitTypes : undefined,
       minBudget: minBudgets ? minBudgets.replace(/,/g, ""):undefined ,
       maxBudget: maxBudgets ? maxBudgets.replace(/,/g, ""):undefined,
   minArea: minAreas ,
   maxArea: maxAreas ,
      buttonActive: active,
      total_result: total,
      project_with: projectWithOption,
      city: city ? city : undefined
    }));
  }, [
    dispatch,
    newP,
    uc,
    rtm,
    bhks,
    projectTypess,
    minBudgets,
    maxBudgets,
    minAreas,
    maxAreas,
    searchQueries,
    unitTypes,
    active,
    total,
    project_age,
    projectWithOption,
  ]);

  return (
    <>
      <div className={cn("px-6 pt-2", className)}>
        {(active === "Under construction" || active === "New Launch") && (
          <Card className="mt-4 p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase">
              Possession Timeline
            </h3>
            <FormCheckbox
              options={ucs as unknown as Options[]}
              name="uc"
              checkboxType="checkbox"
              checkboxStyle="button"
              onValueChange={(value) => {
                setUC(value);
              }}
            />
          </Card>
        )}
        {active === "Ready to Move" && (
          <Card className="mt-4 p-5">
            <h3 className="mb-4 text-sm font-semibold uppercase">
              Project Age
            </h3>
            <FormCheckbox
              options={rtms as unknown as Options[]}
              name="rtm"
              checkboxType="checkbox"
              checkboxStyle="button"
              onValueChange={(value) => {
                setRTM(value);
              }}
            />
          </Card>
        )}

        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">Project type</h3>
          <FormCheckbox
            options={projectTypes as unknown as Options[]}
            name="project_type"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setProjectTypess(value);
            }}
          />
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">Unit Type</h3>
          <FormCheckbox
            options={unit_types as unknown as Options[]}
            name="unit_type"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setUnitTypes(value);
            }}
          />
        </Card>
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">BHK</h3>
          <FormCheckbox
            options={bedrooms as unknown as Options[]}
            name="bhk"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setBhks(value);
            }}
          />
        </Card>
        {/* <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">Price Range</h3>
          <div className="grid grid-cols-2 gap-4">
            <select
              value={minBudgets ? minBudgets : ''}
              onChange={(e) => {
                setMinBudget(e.target.value)

                if((Number(maxBudgets) < Number(e.target.value))||(Number(maxBudgets) === Number(e.target.value))){
                  setMaxBudget('')
                }
                
              }}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <option value="">Min Budget</option>
              {SaleMinBudget.map((item) => (
                <option key={item._id} value={item._id} >
                  ₹ {item.name}
                </option>
              ))}
            </select>
            <select
              value={maxBudgets ? maxBudgets : ''}
              onChange={(e) => {
                // console.log(e.target.value)
                setMaxBudget(e.target.value)
              }}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <option value="">Max Budget</option>
              {SaleMaxBudget.map((item) => (
                Number(item._id) > Number(minBudgets) && (
                  <option key={item._id} value={item._id}>
                    ₹ {item.name}
                  </option>
                )
              ))}
            </select>
          </div>
        </Card> */}
        <Card className="mt-4 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase">
            Area Range (250 - 10000 sqft)
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <select
              value={minAreas ? minAreas : ''}
              onChange={(e) => {
             
                setMinArea(e.target.value)

                if(Number(maxAreas) <= Number(e.target.value)){
                  setMaxArea('')
                }

              }}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <option value="">Min.</option>
                {SaleminArea.map((item) => (
                <option key={item._id} value={item._id}>
                  {formatAreas(Number(item.name))}
                </option>
              ))}
            </select>
            <select
              value={maxAreas ? maxAreas : ''}
              onChange={(e) => {
                // console.log(e.target.value)
                setMaxArea(e.target.value)
              }}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <option value="">Max.</option>
              {SalemaxArea.map((item) => (
                Number(item._id) > Number(minAreas) && (
                  <option key={item._id} value={item._id}>
                    {formatAreas(Number(item.name))}
                  </option>
                )
              ))}
            </select>
          </div>
        </Card>
        <Card className="mt-4 p-5 mb-2">
        <h3 className="mb-4 text-sm font-semibold uppercase">
            Project With Video / VR
          </h3>
          <div>
          <FormCheckbox
            options={projectWithOptions as unknown as Options[]}
            name="project_with"
            checkboxType="checkbox"
            checkboxStyle="button"
            onValueChange={(value) => {
              setProjectWithOption(value);
            }}
          />
          {/* <Select onValueChange={(value)=>{
            setProjectWithOption(value)
          }} value={filterData?.project_with}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Project with..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="video">Video</SelectItem>
              <SelectItem value="vr">VR</SelectItem>
            </SelectContent>
          </Select> */}
          </div>

        </Card>
      </div>
    </>
  );
};

export default Project;
