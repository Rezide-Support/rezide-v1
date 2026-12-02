"use strict";
exports.__esModule = true;
exports.AllProjectsOptions = exports.configurationType = exports.unitType = exports.projectType = exports.projectAges = exports.readyToMove = exports.underConstruction = exports.newlLaunched = exports.TranDummy = exports.Evening = exports.Afternoon = exports.Morning = exports.SaleMaxBudget = exports.SaleMinBudget = exports.RentMaxBudget = exports.RentMinBudget = exports.TimeOnRezideData = exports.floorRangeData = exports.MainDoorExitdirectionData = exports.PreferedApartmentData = exports.ListingWithData = exports.AgeOfBuildingData = exports.ParkingData = exports.BalconiesData = exports.BathroomData = exports.BuildingTypeData = exports.furnishingData = exports.bhkData = exports.PropertyTypeData = exports.SaleData = exports.RentData = void 0;
exports.RentData = [
    { _id: "0", name: "Immediately" },
    { _id: "15", name: "Within 15 days" },
    { _id: "30", name: "Within 30 days" },
    { _id: "40", name: "Beyond 30 days" },
    { _id: "659ffb68f524ad70b2692abf", name: "Coming soon" },
];
exports.SaleData = [
    { _id: "659ab5e6d24fe157c663fbb2", name: "Ready to move" },
    { _id: "659ab5eed24fe157c663fbb6", name: "Under construction" },
    { _id: "659ffb68f524ad70b2692abf", name: "Coming soon" },
];
exports.PropertyTypeData = [
    { _id: "Apartment", name: "Apartment" },
    { _id: "Villa", name: "Villa" },
    { _id: "Independent Houses", name: "Independent Houses" },
    { _id: "Pent House", name: "Pent House" },
    { _id: "Duplex", name: "Duplex" },
    { _id: "Jodi", name: "Jodi" },
];
exports.bhkData = [
    { _id: "650eb48ea1a78c56b3fac901", name: "1 BHK" },
    { _id: "650eb482a1a78c56b3fac8fa", name: "1.5 BHK" },
    { _id: "64de062c4f5f0ae6e602328a", name: "2 BHK" },
    { _id: "64de06494f5f0ae6e602328e", name: "2.5 BHK" },
    { _id: "64de06554f5f0ae6e6023292", name: "3 BHK" },
    { _id: "64de06594f5f0ae6e6023296", name: "3.5 BHK" },
    { _id: "64de065d4f5f0ae6e602329a", name: "4 BHK" },
    { _id: "64de06614f5f0ae6e602329e", name: "4.5 BHK" },
    { _id: "64de06664f5f0ae6e60232a2", name: "5 BHK" },
    { _id: "656730d08eb9d2295cb750ed", name: "5+ BHK" },
    { _id: "650eb55ea1a78c56b3fac910", name: "Studio" },
];
exports.furnishingData = [
    { _id: "650eb6b2a1a78c56b3fac96e", name: "Semi Furnished" },
    { _id: "650eb6cda1a78c56b3fac97d", name: "Fully Furnished" },
    { _id: "650eb699a1a78c56b3fac967", name: "Unfurnished" },
    { _id: "64ebfdd6771989afbc9c5659", name: "Builder Condition" },
    { _id: "64df3f8e97c2b999c22290d6", name: "Bare Shell" },
];
exports.BuildingTypeData = [
    { _id: "Gated Amenities", name: "Gated Amenities" },
    { _id: "Standalone", name: "Standalone" },
    { _id: "Gated No Amenities", name: "Gated No Amenities" },
    { _id: "Standalone Amenities", name: "Standalone Amenities" },
];
exports.BathroomData = [
    { _id: "1", name: "1" },
    { _id: "2", name: "2" },
    { _id: "3", name: "3" },
    { _id: "4", name: "4" },
    { _id: "5", name: "5" },
    { _id: ">", name: ">5" },
];
exports.BalconiesData = [
    { _id: "1", name: "1" },
    { _id: "2", name: "2" },
    { _id: "3", name: "3" },
    { _id: "4", name: "4" },
    { _id: ">", name: ">4" },
];
exports.ParkingData = [
    { _id: "1", name: "1" },
    { _id: "2", name: "2" },
    { _id: "3", name: "3" },
    { _id: "4", name: "4" },
    { _id: ">", name: ">4" },
];
exports.AgeOfBuildingData = [
    { _id: "0-0", name: "<1 year" },
    { _id: "1 - 3 years", name: "1 - 3 years" },
    { _id: "3 - 5 years", name: "3 - 5 years" },
    { _id: "5 - 10", name: "5 - 10 years" },
    { _id: "10 - 20", name: "10 - 20 years" },
    { _id: "> 20", name: ">20 years" },
    { _id: "Under Construction", name: "Under Construction" },
];
exports.ListingWithData = [
    { _id: "Video", name: "Video" },
    { _id: "Photo", name: "Photo" },
    { _id: "VR Tour", name: "VR Tour" },
];
exports.PreferedApartmentData = [
    { _id: "1", name: "1" },
    { _id: "2", name: "2" },
    { _id: "3", name: "3" },
    { _id: "4", name: "4" },
    { _id: "5", name: "5" },
    { _id: "6", name: "6" },
    { _id: "7", name: "7" },
    { _id: "8", name: "8" },
    { _id: "9", name: "9" },
];
exports.MainDoorExitdirectionData = [
    { _id: "E", name: "East" },
    { _id: "W", name: "West" },
    { _id: "N", name: "North" },
    { _id: "S", name: "South" },
    { _id: "NE", name: "North East" },
    { _id: "NW", name: "North West" },
    { _id: "SE", name: "South East" },
    { _id: "SW", name: "South West" },
];
exports.floorRangeData = [
    { _id: "0", name: "Ground Floor" },
    { _id: "1 - 5", name: "1-5" },
    { _id: "6 - 10", name: "6-10" },
    { _id: "11 - 20", name: "11-20" },
    { _id: "20 - 40", name: "20-40" },
    { _id: "40 - 70", name: "40-70" },
];
exports.TimeOnRezideData = [
    { _id: "New lising", name: "New lising" },
    { _id: "Less than 3 days", name: "Less than 3 days" },
    { _id: "Less than 15 days", name: "Less than 15 days" },
    { _id: "Less than 30 days", name: "Less than 30 days" },
    { _id: "Less than 60 days", name: "Less than 60 days" },
    { _id: "Less than 90 days", name: "Less than 90 days" },
    { _id: "AnyTime", name: "Any Time" },
];
exports.RentMinBudget = [
    { _id: "25000", name: "25000" },
    { _id: "30000", name: "30000" },
    { _id: "35000", name: "35000" },
    { _id: "40000", name: "40000" },
    { _id: "50000", name: "50000" },
    { _id: "60000", name: "60000" },
    { _id: "85000", name: "85000" },
    { _id: "100000", name: "1 Lac" },
    { _id: "150000", name: "1.5 Lac" },
    { _id: "200000", name: "2 Lac" },
    { _id: "400000", name: "4 Lac" },
    { _id: "700000", name: "7 Lac" },
    { _id: "1000000", name: "10 Lac" },
];
exports.RentMaxBudget = [
    { _id: "25000", name: "25000" },
    { _id: "30000", name: "30000" },
    { _id: "35000", name: "35000" },
    { _id: "40000", name: "40000" },
    { _id: "50000", name: "50000" },
    { _id: "60000", name: "60000" },
    { _id: "85000", name: "85000" },
    { _id: "100000", name: "1 Lac" },
    { _id: "150000", name: "1.5 Lac" },
    { _id: "200000", name: "2 Lac" },
    { _id: "400000", name: "4 Lac" },
    { _id: "700000", name: "7 Lac" },
    { _id: "1000000", name: "10 Lac" },
];
exports.SaleMinBudget = [
    { _id: "10000000", name: "1CR" },
    { _id: "20000000", name: "2CR" },
    { _id: "30000000", name: "3CR" },
    { _id: "40000000", name: "4CR" },
];
exports.SaleMaxBudget = [
    { _id: "20000000", name: "2CR" },
    { _id: "30000000", name: "3CR" },
    { _id: "40000000", name: "4CR" },
    { _id: "50000000", name: "5CR" },
    { _id: "60000000", name: "6CR" },
];
exports.Morning = [
    { _id: "10:00 PM", name: "10:00 PM" },
    { _id: "10:30 AM", name: "10:30 AM" },
    { _id: "11:00 AM", name: "11:00 AM" },
    { _id: "11:30 AM", name: "11:30 AM" },
    { _id: "12:00 PM", name: "12:00 PM" },
];
exports.Afternoon = [
    { _id: "12:30 PM", name: "12:30 PM" },
    { _id: "1:00 PM", name: "1:00 PM" },
    { _id: "1:30 PM", name: "1:30 PM" },
    { _id: "2:00 PM", name: "2:00 PM" },
    { _id: "2:30 PM", name: "2:30 PM" },
    { _id: "3:00 PM", name: "3:00 PM" },
    { _id: "3:30 PM", name: "3:30 PM" },
    { _id: "4:00 PM", name: "4:00 PM" },
    { _id: "4:30 PM", name: "4:30 PM" },
];
exports.Evening = [
    { _id: "5:00 PM", name: "5:00 PM" },
    { _id: "5:30 PM", name: "5:30 PM" },
    { _id: "6:00 PM", name: "6:00 PM" },
    { _id: "6:30 PM", name: "6:30 PM" },
    { _id: "7:00 PM", name: "7:00 PM" },
];
exports.TranDummy = [
    {
        date: "##########",
        wing: "####",
        floor: "##",
        flat: "####",
        config: "####",
        area: "####",
        sd: "########",
        rpf: "########"
    },
    {
        date: "##########",
        wing: "####",
        floor: "##",
        flat: "####",
        config: "####",
        area: "####",
        sd: "########",
        rpf: "########"
    },
    {
        date: "##########",
        wing: "####",
        floor: "##",
        flat: "####",
        config: "####",
        area: "####",
        sd: "########",
        rpf: "########"
    },
    {
        date: "##########",
        wing: "####",
        floor: "##",
        flat: "####",
        config: "####",
        area: "####",
        sd: "########",
        rpf: "########"
    },
    {
        date: "##########",
        wing: "####",
        floor: "##",
        flat: "####",
        config: "####",
        area: "####",
        sd: "########",
        rpf: "########"
    },
];
// project data
exports.newlLaunched = [
    { _id: "<1", name: "< 1 Yr" },
    { _id: "1", name: "1 Yr" },
    { _id: "2", name: "2 Yr" },
    { _id: "3", name: "3 Yr" },
    { _id: "<3", name: "3+ Yr" },
];
exports.underConstruction = [
    { _id: "< 1 Yr", name: "< 1 Yr" },
    { _id: "1 Yr", name: "1 Yr" },
    { _id: "2 Yr", name: "2 Yr" },
    { _id: "3 Yr", name: "3 Yr" },
    { _id: "3+ Yr", name: "3+ Yr" },
];
exports.readyToMove = [
    { _id: "< 1 Year", name: "< 1 Year" },
    { _id: "1 – 3 Years", name: "1 – 3 Years" },
    { _id: "3 – 5 Years", name: "3 – 5 Years" },
    { _id: "5 – 10 Years", name: "5 – 10 Years" },
    { _id: "10 – 20 Years", name: "10 – 20 Years" },
    { _id: "> 20 Years", name: "> 20 Years" },
];
exports.projectAges = [
    { _id: "<1", name: "< 1 Yr" },
    { _id: "1", name: "1 Yr" },
    { _id: "2", name: "2 Yr" },
    { _id: "3", name: "3 Yr" },
    { _id: "<3", name: "3+ Yr" },
    { _id: "1-3", name: "1 – 3 Years" },
    { _id: "3-5", name: "3 – 5 Years" },
    { _id: "5-10", name: "5 – 10 Years" },
    { _id: "10-20", name: "10 – 20 Years" },
    { _id: ">20", name: "> 20 Years" },
];
//Type String Array //Options ["650c671ba3021fab1835c038"//Gated Amenities,"650c6732a3021fab1835c045"//Standalone,"65320fb5d47054bedb0a9c28"//Gated No Amenities,"655ca24bce88a45e413f05bc"//Standalone Amenities]
exports.projectType = [
    { _id: "650c671ba3021fab1835c038", name: "Gated amenities" },
    { _id: "65320fb5d47054bedb0a9c28", name: "Gated no amenities" },
    { _id: "650c6732a3021fab1835c045", name: "Standalone" },
    { _id: "655ca24bce88a45e413f05bc", name: "Standalone no amenities" },
];
exports.unitType = [
    { _id: "Studio", name: "Studio" },
    { _id: "Apartment", name: "Apartment" },
    { _id: "Jodi", name: "Jodi" },
    { _id: "Duplex", name: "Duplex" },
    { _id: "Penthouse", name: "Penthouse" },
    { _id: "Independent floor", name: "Independent floor" },
    { _id: "Independent house", name: "Independent house" },
    { _id: "Villa", name: "Villa" },
];
exports.configurationType = [
    { _id: "1 BHK", name: "1 BHK" },
    { _id: "1.5 BHK", name: "1.5 BHK" },
    { _id: "2 BHK", name: "2 BHK" },
    { _id: "2.5 BHK", name: "2.5 BHK" },
    { _id: "3 BHK", name: "3 BHK" },
    { _id: "3.5 BHK", name: "3.5 BHK" },
    { _id: "4 BHK", name: "4 BHK" },
    { _id: "4.5 BHK", name: "4.5 BHK" },
    { _id: "5 BHK", name: "5 BHK" },
    { _id: "5+ BHK", name: "5+ BHK" },
];
exports.AllProjectsOptions = [
    { _id: "Latest", name: "Latest" },
    { _id: "Sale Price Low to High", name: "Price: (Low to High)" },
    { _id: "Sale Price High to Low", name: "Price: (High to Low)" },
    { _id: "Plot Area (Low to High)", name: "Plot Area: (Low to High)" },
    { _id: "Plot Area (High to Low)", name: "Plot Area: (High to Low)" },
];
