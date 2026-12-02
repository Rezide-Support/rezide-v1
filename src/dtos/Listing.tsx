export interface AvailableUnitsProps {
    params: { project: string },
};

export type Listing = {
    _id: string;
    broker_and_agent: {
        broker_id: string;
    },
    commercial_details: {
        property_purpose: string;
        availablility_status?: {
            name?: string;
        };
    };
};

export type Amenity = {
    _id: string;
    label: string;
    url: string;
};

export type UniqueAmenity = {
    _id: string;
    label: string;
    images: Array<string>;
}