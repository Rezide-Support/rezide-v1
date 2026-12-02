import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
dayjs.extend(isSameOrAfter);

export const availabilityStatus = (date: string, format?: string): string => {
    if (!date) {
        return "";
    }

    return dayjs().isSameOrAfter(dayjs(date), "date") ?
        "Available" :
        `Available from ${dayjs(date).format(format ? format : "D MMM, YYYY")}`;
}

export enum Directions {
    N = "north",
    NE = "north east",
    E = "east",
    SE = "south east",
    S = "south",
    SW = "south west",
    W = "west",
    NW = "north west",
}

export const popAndReturnArray = (arr: any[]): any[] => {
    arr.pop();
    return arr;
}

export const roundToTwoDecimals = (num: number): number => {
    return Math.round((num + Number.EPSILON) * 100) / 100;
}

export const isYouTubeURL = (video: string) => {
    const regex =
        /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = video.match(regex);

    if (match) {
        const videoId = match[1];
        return videoId; // Output: gi1K7Gor1CY
    }

    return false;
};

export const toFixedFormat = (num: number | string | null | undefined) => {
    const value = typeof num === "number" ? num : Number(num);
    if (!Number.isFinite(value)) return "0";
    return value % 1 === 0 ? String(Math.floor(value)) : value.toFixed(2);
}
