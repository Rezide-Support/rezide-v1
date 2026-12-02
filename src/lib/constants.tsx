const MAIN_URL =
  process.env.NODE_ENV === "production" ? "" : "https://api.rezide.in";

export const BASE_URL = MAIN_URL + "/v1/admin";
export const USER_URL = "/user/user";
export const LOCATION_URL = "/localisation/location";
