export interface ProjectsProps {
    params?: any;
    searchParams?: ProjectsParamsData;
    activeTab?: string;
}

export interface ProjectsParamsData {
  page?: number;
  pageSize?: number;
  searchQuery?: string;
  subRegions?:any
  city?: string;
  locality?: any;
  region?: any;
  project_names_localities_subRegions?: any;
  views?: string;
  selectedBudget?: any;
  // selectedArea?: any;
  sub_region?: any;
  project_age?: string;
  project_new?: string;
  project_uc?: string;
  building_type?: string;
  project_rtm?: string;
  project_type?: string;
  bhk?: string;
  minBudget?: string;
  maxBudget?: string;
  minArea?: string;
  maxArea?: string;
  sortBy?: string;
  project_with?:any
}