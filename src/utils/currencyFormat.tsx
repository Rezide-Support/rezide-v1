import React from "react";

export const currencyFormat = (num: number) => {
  // Indian Currency Format
  return (
    "Rs " +
    new Intl.NumberFormat("en-IN", { maximumSignificantDigits: 3 }).format(num)
  );
};

export const currencyFormatWithCommas = (number: number, separator: string = "") => {
  if (number >= 10000000) {
    return (number / 10000000).toFixed(2) + separator + " Cr.";
  } else if (number >= 100000) {
    return (number / 100000).toFixed(2) + separator + "L";
  } else if (number >= 10000) {
    return (number / 1000) + separator + "K";
  }
  return `${number?.toString()}`;
}