// import { useGetLocalityBySubRegionQuery } from '@/lib/slice/api/regionApiSlice'
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { useGetLocalitiesByRegionQuery } from '@/lib/slice/api/localityApiSlice';
import { useGetProjectsByFiltersCountQuery } from '@/lib/slice/api/projectApiSlice';
import { updateFilterData } from '@/lib/slice/filterFormSlice';
import { ProjectsParamsData } from '@/types/Projects';
import { useSearchParams } from 'next/navigation';
import React, { use, useEffect, useRef, useState } from 'react'
let tabs = [
  {
    label: "Western Suburbs",
    value: "652f80b3e8970d4f09aef4d6",
  },
  {
    label: "Eastern Suburbs",
    value: "652f80b3e8970d4f09aef4d7",
  },
  {
    label: "South Mumbai",
    value: "652f80b3e8970d4f09aef4d9",
  },
  {
    label: "Harbour Suburbs",
    value: "652f80b3e8970d4f09aef4d8",
  },
  {
    label: "Thane",
    value: "66a77b6e79bc1a243448f47b",
  },
  {
    label: "Navi Mumbai",
    value: "66b9b2297cb31128e54f7025",
  },
];

interface Props{
  selected:string[];
  setSelected:React.Dispatch<React.SetStateAction<string[]>>
}
const LocalityProjectFilter:React.FC<Props> = ({selected,setSelected}) => {
  // const [selected, setSelected] = useState<string[]>([]);
      const [activeTab, setActiveTab] = useState(tabs[0] || "");
      const [page, setPage] = useState(1);
const [hasMore, setHasMore] = useState(true);
// const [isLoading, setIsLoading] = useState(false);
      const dispatch=useAppDispatch();
      const [localityList, setLocalityList] = useState<any[]>([]);
      const [localitysearchQuery, setLocalitySearchQuery] = useState("");
    // const [getLocalities] = useGetLocalityBySubRegionMutation();
    const {data:localities, isLoading, refetch}=useGetLocalitiesByRegionQuery({
        region:activeTab.value,
        searchQuery:localitysearchQuery,
        page,
        pageSize:10,
    }, { refetchOnMountOrArgChange: true });
    // let localityList=localities?.data || [];
    // console.log("localities",localities?.data);
      const handleToggle = (value: string) => {
    // console.log('selected',selected);
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );

  };
  
  const filterData = useAppSelector((state) => state.filterData);
  const params=useSearchParams();
    
      const filters: Record<string, any[]> = {}; // Add index signature to allow indexing with a string
  
    Array.from(params.entries()).forEach(([key, value]) => {
      (filters as any)[key] = value.split(",");
    });
  
    console.log(filters);

    //  const param = filters as ProjectsParamsData;
    
    // console.log("mergedArray",mergedArray);
    // let filtersURL = params.get(`project_names_localities_subRegions`) ? params.get(`project_names_localities_subRegions`)?.split(",") : [];
    let { total_result, searchQuery, ...restFilterData } = filterData || {};

    const mergedArray = [...searchQuery||[], ...selected];
  let updatedFilterData = {
    ...restFilterData,
    ...(filters.city && { city: filters.city }),
    bhks: filters.bhk,
    subRegions:selected,
    project_names_localities_subRegions: searchQuery || []
  };
  // console.log("updatedFilterData",updatedFilterData);
  const { data } = useGetProjectsByFiltersCountQuery(updatedFilterData,
     { refetchOnMountOrArgChange: true }
   );

   let total=data ? data?.result_count:""
   useEffect(() => {
      let _filterData={
        ...filters,
        ...updatedFilterData,
        // searchQuery:searchQuery,
        total_result:total
      }
      // handleClick(filterkey,selected);
      dispatch(updateFilterData(_filterData));
    }, [selected, dispatch]);
  useEffect(() => {
  if (localities?.data) {
    setLocalityList((prev) =>
      page === 1 ? localities.data : [...prev, ...localities.data]
    );
    setHasMore(localities.data.length >= 9); // check if next page may exist
  }
}, [localities]);
useEffect(() => {
  setPage(1);
  setLocalityList(localities?.data || []);
}, [activeTab, searchQuery]);
const observer = useRef<IntersectionObserver | null>(null);
const lastItemRef = useRef<HTMLLabelElement | null>(null);

useEffect(() => {
  if (observer.current) observer.current.disconnect();

  observer.current = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && hasMore && !isLoading) {
      setPage((prev) => prev + 1);
    }
  });

  if (lastItemRef.current) {
    observer.current.observe(lastItemRef.current);
  }

  return () => observer.current?.disconnect();
}, [localityList, hasMore, isLoading]);
  return (
    <div className='max-w-full'>
       <Input
            placeholder="Search"
            type="text"
            className="mb-4"
           value={localitysearchQuery}
            onChange={(e) => setLocalitySearchQuery(e.target.value)}
          />
          {tabs && tabs.length > 0 ? (
          <div className="scrollbar-hide overflow-x-auto">
            <div className="flex min-w-max gap-6 whitespace-nowrap border-b border-gray-300">
              {tabs.map((tab, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 text-sm transition-colors duration-200 ${
                    activeTab.value === tab.value
                      ? "border-b-2 border-black font-bold text-black"
                      : "text-gray-500 hover:text-black"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        ):(
          <>
          <h1>No Data Available</h1>
          </>
        )}
       <div className="grid gap-6 mt-4 max-h-[68vh] lg:max-h-72 overflow-y-auto scrollbar-hide">
  {localityList.length > 0 ? (
    localityList.map((opt: any, index) => (
      <label
        key={opt.value}
        className="flex cursor-pointer items-center justify-between gap-2"
        ref={index === localityList.length - 1 ? lastItemRef : null}
      >
        <div className="flex items-center gap-1">
          {opt.icon && (
            <img
              src={opt.icon}
              alt={opt.label}
              className="h-5 w-5 object-contain text-gray-500"
            />
          )}
          <span className="text-sm">{opt.name}</span>
        </div>
        <Checkbox
          checked={selected.includes(opt.name)}
          onCheckedChange={() => handleToggle(opt.name)}
        />
      </label>
    ))
  ) : (
    <h1 className='text-gray-600 pt-[50%] lg:pt-0 text-center'>No Locality Available</h1>
  )}
  {isLoading && <p className="text-center text-gray-400">Loading more...</p>}
</div>



    </div>
  )
}

export default LocalityProjectFilter
