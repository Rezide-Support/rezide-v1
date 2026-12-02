// import { useGetLocalityBySubRegionQuery } from '@/lib/slice/api/regionApiSlice'
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { useGetLocalitiesByRegionQuery } from '@/lib/slice/api/localityApiSlice';
import { useGetProjectsByFiltersCountQuery } from '@/lib/slice/api/projectApiSlice';
import { useGetViewsQuery } from '@/lib/slice/api/repositoryApiSlice';
import { updateFilterData } from '@/lib/slice/filterFormSlice';
import { useSearchParams } from 'next/navigation';
import React, { use, useEffect, useState } from 'react'
let tabs=[{
    label:"Scenic Views",
    value:"Scenic Views"
},{
label:"Premium Views",
    value:"Premium Views"
},{
label:"Urban & City Views",
    value:"Urban & City Views"
},{
label:"Amenities",
    value:"Amenities"
},
]

interface Props {
    selected:string[];
  setSelected:React.Dispatch<React.SetStateAction<string[]>>
}
const ViewsFilter:React.FC<Props> = ({selected,setSelected}) => {
//   const [selected, setSelected] = useState<string[]>([]);
      const [activeTab, setActiveTab] = useState(tabs[0] || "");
      const dispatch=useAppDispatch();
      // const [searchQuery, setSearchQuery] = useState("");
    // const [getLocalities] = useGetLocalityBySubRegionMutation();
    const {data:views}=useGetViewsQuery({
        header:encodeURIComponent(activeTab.value),
        searchQuery:'',
        page:1,
        pageSize:9
    });
    let localityList=views?.data || [];
    // console.log("views",views);
      const handleToggle = (value: string) => {
    // console.log('selected',selected);
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );

  };
    const params = useSearchParams();
  
    const filters: Record<string, any[]> = {}; // Add index signature to allow indexing with a string

  Array.from(params.entries()).forEach(([key, value]) => {
    (filters as any)[key] = value.split(",");
  });

  console.log(filters);
  
  const filterData = useAppSelector((state) => state.filterData);
  console.log('filterData',filterData);
  // let { total_result, project_names_localities_subRegions, searchQuery, ...restFilterData } = filterData || {};

  let mergedArray=[]
  // let updatedFilterData = {
  //   ...restFilterData,
  //   project_names_localities_subRegions: [...project_names_localities_subRegions, ...searchQuery],
  //   views: selected ?? 'all'
  // };
  // const { data } = useGetProjectsByFiltersCountQuery(updatedFilterData,
  //    { refetchOnMountOrArgChange: true }
  //  );

  //  let total=data ? data?.result_count:""
  //  useEffect(() => {
  //   console.log('filterData',filterData)
  //   console.log('updatedFilterData',updatedFilterData)
  //     let _filterData={
  //       ...filters,
  //       ...updatedFilterData,
  //       // searchQuery:searchQuery,
  //       // total_result:total
  //     }
  //     // handleClick(filterkey,selected);
  //     dispatch(updateFilterData(_filterData));
  //   }, [selected, dispatch]);

  return (
    <div className='max-w-full'>
       {/* <Input
            placeholder="Search"
            type="text"
            className="mb-4"
           value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          /> */}
          {tabs && tabs.length > 0 ? (
          <div className="scrollbar-hide overflow-x-auto">
            <div className="flex min-w-max  gap-6 whitespace-nowrap border-b border-gray-300">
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
        <div className="grid gap-6 mt-4 max-h-72 overflow-y-auto scrollbar-hide">
          {localityList.length > 0 ? localityList.map((opt:any) => (
            <label
              key={opt.value}
              className="flex cursor-pointer items-center justify-between gap-2"
            >
              <div className="flex items-center gap-1">
                {/* {opt.icon && (
                  <img
                    src={`https://api.rezide.in/v1/admin/file/upload/${opt.icon}`}
                    alt={opt.label}
                    className="h-5 w-5 object-contain text-gray-500"
                  />
                )} */}
                <span className="text-sm capitalize">{opt.name}</span>
              </div>
              <Checkbox
                checked={selected.includes(opt.name)}
                onCheckedChange={() => handleToggle(opt.name)}
              />
            </label>
          )):(
            <>
            <h1 className='text-gray-600 pt-[50%] lg:pt-0 text-center'>No Views Available</h1>
            </>
          )}
        </div>


    </div>
  )
}

export default ViewsFilter