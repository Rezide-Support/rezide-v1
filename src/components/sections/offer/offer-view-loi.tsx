"use client";
import React from "react";
import { useGetOffersQuery } from "@/lib/slice/api/listingApiSlice";
import { Spinner } from "@/components/elements/Spinner";

type offerViewLOIProps = {
  params?: any;
};

export default function OfferViewLOI({ params }: offerViewLOIProps) {
  const {
    data: getOffers,
    isFetching: isFetchingOffer,
    isLoading: isLoadingOffer,
  } = useGetOffersQuery(params.id);
  const data = getOffers ? getOffers : "";

  if (isLoadingOffer) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  const tenantBrokerAgent = data?.tenant_broker_data
    ? `${data?.tenant_broker_data?.fname} ${data?.tenant_broker_data?.lname}`
    : `${data.broker_data?.salutation?.label} ${data.broker_data?.fname} ${data.broker_data?.lname}`;

  const tenantBrokerFirm = data?.tenant_broker_data
    ? data?.tenant_broker_data?.firmname
    : data?.broker_firmname;

  function number2word(value: any) {
    var fraction = Math.round(frac(value) * 100);
    var f_text = "";

    if (fraction > 0) {
      f_text = "and " + convert_number(fraction) + " paise";
    }

    return convert_number(value) + f_text + " only";
  }

  function frac(f: any) {
    return f % 1;
  }

  function convert_number(number: any) {
    if (number < 0 || number > 999999999) {
      return "NUMBER OUT OF RANGE!";
    }
    var Gn = Math.floor(number / 10000000); /* Crore */
    number -= Gn * 10000000;
    var kn = Math.floor(number / 100000); /* lakhs */
    number -= kn * 100000;
    var Hn = Math.floor(number / 1000); /* thousand */
    number -= Hn * 1000;
    var Dn = Math.floor(number / 100); /* Tens (deca) */
    number = number % 100; /* Ones */
    var tn = Math.floor(number / 10);
    var one = Math.floor(number % 10);
    var res = "";

    if (Gn > 0) {
      res += convert_number(Gn) + " Crore";
    }
    if (kn > 0) {
      res += (res == "" ? "" : " ") + convert_number(kn) + " Lakh";
    }
    if (Hn > 0) {
      res += (res == "" ? "" : " ") + convert_number(Hn) + " Thousand";
    }

    if (Dn) {
      res += (res == "" ? "" : " ") + convert_number(Dn) + " Hundred";
    }

    var ones = Array(
      "",
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Nine",
      "Ten",
      "Eleven",
      "Twelve",
      "Thirteen",
      "Fouteen",
      "Fiteen",
      "Sixteen",
      "Seventeen",
      "Eightteen",
      "Nineteen"
    );
    var tens = Array(
      "",
      "",
      "Twenty",
      "Thirty",
      "Fourty",
      "Fifty",
      "Sixty",
      "Seventy",
      "Eighty",
      "Ninety"
    );

    if (tn > 0 || one > 0) {
      if (!(res == "")) {
        res += " and ";
      }
      if (tn < 2) {
        res += ones[tn * 10 + one];
      } else {
        res += tens[tn];
        if (one > 0) {
          res += "-" + ones[one];
        }
      }
    }

    if (res == "") {
      res = "zero";
    }
    return res;
  }

  function nth(n: any) {
    return ["st", "nd", "rd"][((((n + 90) % 100) - 10) % 10) - 1] || "th";
  }

  const getMonths = (totalMonths: any) => {
    const months = +totalMonths.split(" ")[0];
    const ranges = [];
    let startMonth = 1;
    while (startMonth <= months) {
      const endMonth = Math.min(startMonth + 11, months);
      ranges.push(`${startMonth} - ${endMonth}`);
      startMonth += 12;
    }
    return ranges;
  };

  return (
    <>
      <div className="mx-3 my-5  md:mx-40">
        <div className="md:container">
          <div className="bg-[#000000] px-1 py-5 text-center text-xl font-semibold text-[#FFFFFF] md:text-2xl">
            OFFER DETAILS
          </div>
          <div id="review" className="review-form">
            <div className="parties-involved">
              <h2 className="my-5 text-xl font-semibold text-[#00000] md:text-xl">
                I. PARTIES INVOLVED
              </h2>
              <div className="grid gap-2">
                <div className="review-list flex gap-1">
                  <div className="flex w-2/5 items-center border border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl">
                    Licensor
                  </div>
                  <div className="grid w-3/5 gap-2 border border-[#D9D9D9] p-4">
                    <div>
                      <span className="text-sm font-semibold md:text-base">
                        Owners:
                      </span>
                      {data["owners"] &&
                        data["owners"].length > 0 &&
                        data["owners"].map((item: any, index: number) => (
                          <p
                            key={index}
                            className="flex items-center justify-between text-sm md:text-base"
                          >
                            {index + 1}.&nbsp;
                            {item["contact_id"]["salutation"]["label"] &&
                              item["contact_id"]["salutation"]["label"]}
                            &nbsp;
                            {item["contact_id"]["fname"] &&
                              item["contact_id"]["fname"]}
                            &nbsp;
                            {item["contact_id"]["lname"] &&
                              item["contact_id"]["lname"]}
                          </p>
                        ))}

                      {/* <span className="text-red">Status: NRI</span> */}
                    </div>
                    <div>
                      <span className="text-sm font-semibold md:text-base">
                        Represented by:
                      </span>
                      <p className="text-sm md:text-base">
                        {data?.listing_broker_firmname
                          ? data.listing_broker_firmname
                          : "NA"}
                      </p>
                    </div>
                    <div>
                      <span className="text-sm font-semibold md:text-base">
                        Agent:
                      </span>
                      <p className="text-sm md:text-base">
                        1.&nbsp;
                        {data.listing_broker_data?.salutation?.label &&
                          data.listing_broker_data?.salutation?.label}
                        &nbsp;
                        {data.listing_broker_data?.fname &&
                          data.listing_broker_data?.fname}
                        &nbsp;
                        {data.listing_broker_data?.lname &&
                          data.listing_broker_data?.lname}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="review-list flex gap-1">
                  <div className="flex w-2/5 items-center  border border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl">
                    Licensee
                  </div>
                  <div className="grid w-3/5 gap-2 border border-[#D9D9D9] p-4">
                    <div>
                      <span className="text-sm font-semibold md:text-base">
                        Prospects:
                      </span>
                      <p className="flex items-center justify-between text-sm md:text-base">
                        1.&nbsp;
                        {data.tenant?.salutation?.label &&
                          data.tenant?.salutation?.label}
                        &nbsp;
                        {data.tenant?.fname && data.tenant?.fname}
                        &nbsp;
                        {data.tenant?.lname && data.tenant?.lname}
                        {/* <span className="text-red">Status: NRI</span> */}
                      </p>
                      {/* {data["tenant"]["tenant_details"] &&
                        data["personal"]["tenant_details"].length > 0 &&
                        data["personal"]["tenant_details"].map(
                          (item: any, index: number) => (
                            <p
                              key={index}
                              className="flex items-center justify-between text-sm md:text-base"
                            >
                              {index + 1}.
                              {item["details"]["salutation"] &&
                                item["details"]["salutation"]}
                              {item["details"]["firstname"] &&
                                item["details"]["firstname"]}
                              {item["details"]["lastname"] &&
                                item["details"]["lastname"]}
                              
                            </p>
                          )
                        )} */}
                    </div>
                    <div>
                      <span className="text-sm font-semibold md:text-base">
                        Represented by:
                      </span>
                      <p className="text-sm md:text-base">
                        {tenantBrokerFirm ? tenantBrokerFirm : "NA"}
                      </p>
                    </div>
                    <div>
                      <span className="text-sm font-semibold md:text-base">
                        Agent:
                      </span>
                      <p className="text-sm md:text-base">
                        1.&nbsp;
                        {tenantBrokerAgent}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="commercials">
              <h2 className="my-5 text-xl font-semibold text-[#00000] md:text-xl">
                II. COMMERCIALS
              </h2>
              <div className="grid gap-2">
                <div className="review-list flex gap-1">
                  <div className="flex w-2/5 items-center  border border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl">
                    2. The Premises
                  </div>
                  <div className="grid w-3/5 gap-2 border border-[#D9D9D9] p-4">
                    <span className="text-sm md:text-base">
                      <span className="text-sm font-semibold md:text-base">
                        Apartment No:
                      </span>
                      &nbsp;
                      {data.project_unit_id?.listing_details?.unit_no
                        ?.tower_name &&
                        data.project_unit_id?.listing_details?.unit_no
                          ?.tower_name}
                      -
                      {data.project_unit_id?.listing_details?.unit_no?.unit &&
                        data.project_unit_id?.listing_details?.unit_no?.unit}
                      ,&nbsp;
                      {data.project_unit_id?.listing_details?.project
                        ?.general_information?.project_name &&
                        data.project_unit_id?.listing_details?.project
                          ?.general_information?.project_name}
                    </span>
                    <span className="text-sm md:text-base">
                      <span className="text-sm font-semibold md:text-base">
                        Address:
                      </span>
                      &nbsp;
                      {data.project_unit_id?.listing_details?.project
                        ?.locality_and_address?.address?.locality &&
                        data.project_unit_id?.listing_details?.project
                          ?.locality_and_address?.address?.locality}
                      ,{" "}
                      {data.project_unit_id?.listing_details?.project
                        ?.locality_and_address?.address?.city &&
                        data.project_unit_id?.listing_details?.project
                          ?.locality_and_address?.address?.city}
                      ,{" "}
                      {data.project_unit_id?.listing_details?.project
                        ?.locality_and_address?.address?.pincode &&
                        data.project_unit_id?.listing_details?.project
                          ?.locality_and_address?.address?.pincode}
                    </span>
                    <span className="text-sm md:text-base">
                      <span className="text-sm font-semibold md:text-base">
                        Config:&nbsp;
                      </span>
                      {data.project_unit_id?.listing_details?.bhk?.name
                        ? data.project_unit_id?.listing_details?.bhk?.name
                        : "NA"}
                    </span>
                    <span className="text-sm md:text-base">
                      <span className="text-sm font-semibold md:text-base">
                        Area:&nbsp;
                      </span>
                      {data.project_unit_id?.listing_details?.area
                        ? `${data.project_unit_id?.listing_details?.area} sq. ft Carpet area`
                        : "NA"}
                    </span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="flex w-2/5 items-center  border border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl">
                    3. Car Parking
                  </div>
                  <div className="grid w-3/5 gap-2 border border-[#D9D9D9] p-4">
                    <div className="text-sm md:text-base">
                      {data.project_unit_id?.listing_details?.[
                        "no_of_parkings"
                      ] &&
                        data.project_unit_id?.listing_details?.[
                          "no_of_parkings"
                        ]}
                      &nbsp; Nos Covered
                    </div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="flex w-2/5 items-center  border border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl">
                    4. Type of agreement
                  </div>
                  <div className="grid w-3/5 gap-2 border border-[#D9D9D9] p-4">
                    <div className="text-sm capitalize md:text-base">
                      {" "}
                      {data["lease_type"] && data["lease_type"]}
                    </div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="flex w-2/5 items-center  border border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl">
                    License Period
                  </div>
                  <div className="grid w-3/5 gap-2 border border-[#D9D9D9] p-4">
                    <span className="text-sm md:text-base">
                      <span className="heading">
                        Commence/Occupation Date:&nbsp;
                        {/* 22 June 2023 */}
                        {data["rent_start_date"]
                          ? new Date(
                              data["rent_start_date"]
                            ).toLocaleDateString("en-US", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                          : "NA"}
                      </span>
                    </span>
                    <span className="text-sm md:text-base">
                      <span className="heading">License Period: </span>
                      {data &&
                        data["contract_period"] &&
                        data["contract_period"]}
                    </span>
                    <span className="text-sm md:text-base">
                      <span className="heading">Lock-in Period: </span>
                      {data && data["lock_in_period"] && data["lock_in_period"]}
                    </span>
                    <span className="text-sm md:text-base">
                      <span className="heading">Notice Period: </span>
                      {data && data["notice_period"] && data["notice_period"]}
                    </span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="flex w-2/5 items-center  border border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl">
                    License Fee
                  </div>
                  <div className="grid w-3/5 gap-2 border border-[#D9D9D9] p-4">
                    <span className="text-sm md:text-base">
                      <span className="heading">License Fee Due Date:</span>
                      &nbsp;
                      {data["monthly_due_date"]}
                      {nth(data["monthly_due_date"])} of every month
                    </span>
                    {data["rent_escalation"] &&
                      data["rent_escalation"].length > 0 &&
                      data["rent_escalation"].map(
                        (item: any, index: number) => {
                          const ranges = getMonths(data.contract_period);
                          return (
                            <span
                              key={item["_id"] && item["_id"]}
                              className="text-sm md:text-base"
                            >
                              <span className="heading">
                                Month {getMonths(data.contract_period)[index]}{" "}
                                {item["month"] && item["month"]}:
                              </span>
                              Rs.{" "}
                              {item["rent"] &&
                                item["rent"].toLocaleString("en-IN")}
                              /-
                            </span>
                          );
                        }
                      )}
                    <span className="review-text text-sm md:text-base">
                      The License Fee includes: (to be paid by the licensor)
                      <ul>
                        <li>Property taxes</li>
                        <li>
                          Society maintenance charges, water charges, etc.
                        </li>
                      </ul>
                    </span>
                    <span className="review-text text-sm md:text-base">
                      The License Fee excludes: (to be paid by the licensee)
                      <ul>
                        <li>
                          Utility charges (gas, electricity, internet, cable TV,
                          etc. on actuals)
                        </li>
                        <li>GST Charges if applicable</li>
                      </ul>
                    </span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="flex w-2/5 items-center  border border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl">
                    Security Deposit
                  </div>
                  <div className="grid w-3/5 gap-2 border border-[#D9D9D9] p-4">
                    <span className="text-sm font-semibold md:text-base">
                      INR{" "}
                      {data["security_deposit"] &&
                        data["security_deposit"].toLocaleString("en-IN")}
                      /-&nbsp; (
                      {data["security_deposit"] &&
                        number2word(data["security_deposit"])}
                      )
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {data["requests"] && data["requests"].length > 0 && (
              <div className="licensee_request">
                <h2 className="my-5 text-xl font-semibold text-[#00000] md:text-xl">
                  III. LICENSEE REQUESTS
                </h2>
                <div className="grid gap-2">
                  {data["requests"].map((item: any, index: number) => (
                    <div className="flex gap-1" key={index}>
                      <div className="flex w-2/5 items-center  border border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl">
                        Request {index + 1}
                      </div>
                      <div className="grid w-3/5 gap-2 border border-[#D9D9D9] p-4">
                        <span className="text-sm font-semibold md:text-base">
                          {item && item}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="licensee_details">
              <h2 className="my-5 text-xl font-semibold text-[#00000] md:text-xl">
                IV. LICENSEE DETAILS
              </h2>
              <div className="grid gap-2">
                {data["lease_type"] && data["lease_type"] === "company" ? (
                  <div className="grid gap-2">
                    <h4 className="text-sm font-semibold text-[#000000] md:text-xl">
                      Licensee 1
                    </h4>
                    <div className="grid gap-1 overflow-x-auto lg:flex lg:overflow-visible">
                      <div className="flex w-full items-center border  border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl lg:w-2/5">
                        Company Details
                      </div>
                      <div className="grid w-3/5 gap-2 border border-[#D9D9D9] p-4">
                        <span className="review-text text-sm md:text-base">
                          <span className="heading">Name: </span>
                          &nbsp;
                          {data["company"]["name"] && data["company"]["name"]}
                        </span>
                        <span className="review-text text-sm md:text-base">
                          <span className="heading">Company Type: </span>
                          &nbsp;{" "}
                          {data["company"]["type"] && data["company"]["type"]}
                        </span>
                        <span className="review-text text-sm md:text-base">
                          <span className="heading">Address: </span>
                          &nbsp;{" "}
                          {data["company"]["address"]["full"] &&
                            data["company"]["address"]["full"]}
                          {data["company"]["address"]["city"] &&
                            data["company"]["address"]["city"]}
                          {data["company"]["address"]["pincode"] &&
                            data["company"]["address"]["pincode"]}
                        </span>
                        <span className="review-text text-sm md:text-base">
                          <span className="heading">Pan Number: </span>
                          &nbsp;{" "}
                          {data["company"]["pan"] && data["company"]["pan"]}
                        </span>
                        <span className="review-text text-sm md:text-base">
                          <span className="heading">GST Number: </span>
                          &nbsp;
                          {data["company"]["gstin"]["gst_number"] &&
                            data["company"]["gstin"]["gst_number"]}
                        </span>
                      </div>
                    </div>
                    <div className="grid gap-1 overflow-x-auto lg:flex lg:overflow-visible">
                      <div className="flex w-full items-center border  border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl lg:w-2/5">
                        Contact Person Details
                      </div>
                      <div className="grid w-3/5 gap-2 border border-[#D9D9D9] p-4">
                        <span className="review-text text-sm md:text-base">
                          <span className="heading">Person Name: </span>
                          &nbsp;
                          {data["company"]["contact_person_details"]["name"] &&
                            data["company"]["contact_person_details"]["name"]}
                        </span>
                        <span className="review-text text-sm md:text-base">
                          <span className="heading">Person Phone: </span>
                          &nbsp;
                          {data["company"]["contact_person_details"]["phone"] &&
                            data["company"]["contact_person_details"]["phone"]}
                        </span>
                        <span className="review-text text-sm md:text-base">
                          <span className="heading">Person Email: </span>
                          &nbsp;
                          {data["company"]["contact_person_details"]["email"] &&
                            data["company"]["contact_person_details"]["email"]}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  data?.personal?.tenant_details &&
                  data?.personal?.tenant_details.length > 0 &&
                  data?.personal?.tenant_details.map(
                    (item: any, index: number) => (
                      <div key={index} className="grid gap-2">
                        <h4 className="text-sm font-semibold text-[#000000] md:text-xl">
                          Licensee {index + 1}
                        </h4>
                        <div className="grid gap-1 overflow-x-auto lg:flex lg:overflow-visible">
                          <div className="flex w-full items-center border  border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl lg:w-2/5">
                            Personal Details
                          </div>
                          <div className="grid w-full gap-2 border border-[#D9D9D9] p-4 lg:w-3/5">
                            <span className="review-text text-sm md:text-base">
                              <span className="heading">Name: </span>
                              &nbsp;
                              {item.details.salutation &&
                                item.details.salutation}
                              &nbsp;
                              {item.details.firstname && item.details.firstname}
                              &nbsp;
                              {item.details.lastname && item.details.lastname}
                            </span>
                            <span className="review-text text-sm md:text-base">
                              <span className="heading">Marital Status: </span>
                              &nbsp;{" "}
                              {item["details"]["marital_status"] &&
                                item["details"]["marital_status"]}
                            </span>
                          </div>
                        </div>
                        <div className="grid gap-1 overflow-x-auto lg:flex lg:overflow-visible">
                          <div className="flex w-full items-center border  border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl lg:w-2/5">
                            Occupation
                          </div>
                          <div className="grid w-3/5 gap-2 border border-[#D9D9D9] p-4">
                            <span className="review-text text-sm md:text-base">
                              <span className="heading">
                                Occupation Status:
                              </span>
                              &nbsp;
                              {item["occupation"]["status"] &&
                                item["occupation"]["status"]}
                            </span>
                            <span className="review-text text-sm md:text-base">
                              <span className="heading">Company Name: </span>
                              &nbsp;
                              {item["occupation"]["company_name"]
                                ? item["occupation"]["company_name"]
                                : "NA"}
                            </span>
                            <span className="review-text text-sm md:text-base">
                              <span className="heading">Company Type: </span>
                              &nbsp;
                              {item["occupation"]["company_type"]
                                ? item["occupation"]["company_type"]
                                : "NA"}
                            </span>
                            <span className="review-text text-sm md:text-base">
                              <span className="heading">LinkedIn URL:</span>
                              &nbsp;
                              {item["occupation"]["linkedin"] &&
                                item["occupation"]["linkedin"]}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  )
                )}
                <div className="mb-3 grid gap-1 overflow-x-auto lg:flex lg:overflow-visible">
                  <div className="flex w-full items-center border  border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl lg:w-2/5">
                    Use of Premise
                  </div>
                  <div className="grid w-full gap-2 border border-[#D9D9D9] p-4 lg:w-3/5">
                    <span className="review-text text-sm md:text-base">
                      <span className="heading">Occupancy Type:</span>
                      &nbsp;
                      {data?.use_of_premise?.occupancy_type &&
                        data?.use_of_premise?.occupancy_type}
                    </span>
                    <span className="review-text text-sm md:text-base">
                      <span className="heading">No. of Occupants:</span> &nbsp;
                      {data?.use_of_premise?.no_of_occupants &&
                        data?.use_of_premise?.no_of_occupants}
                    </span>
                    <span className="review-text text-sm md:text-base">
                      <span className="heading">Pets:</span> &nbsp;{" "}
                      {data?.use_of_premise?.pets === "true" ? "Yes" : "No"}
                    </span>
                    {data?.use_of_premise?.pets === "true" ? (
                      <span className="review-text text-sm md:text-base">
                        <span className="heading">Pet Details:</span> &nbsp;
                        {data["use_of_premise"]["pet_details"]
                          ? data["use_of_premise"]["pet_details"]
                          : null}
                      </span>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
              </div>
            </div>
            {data.occupant_details && data.occupant_details.length > 0 && (
              <div className="licensee_details">
                <h2 className="my-5 text-xl font-semibold text-[#00000] md:text-xl">
                  V. OCCUPANT DETAILS
                </h2>
                <div className="grid gap-2">
                  {data.occupant_details.map((item: any, index: number) => {
                    return (
                      <>
                        <h4 className="text-sm font-semibold text-[#000000] md:text-xl">
                          Occupant {index + 1}
                        </h4>
                        <div className="flex gap-1">
                          <div className="flex w-2/5 items-center  border border-[#D9D9D9] bg-[#F3F3F3] p-4 text-sm font-semibold md:text-xl">
                            Occupant {index + 1} DETAILS
                          </div>
                          <div className="grid w-3/5 gap-2 border border-[#D9D9D9] p-4">
                            <span className="review-text text-sm md:text-base">
                              <span className="heading">Name: </span>
                              &nbsp;{item.name ? item.name : "NA"}
                            </span>
                            <span className="review-text text-sm md:text-base">
                              <span className="heading">Date of Birth: </span>
                              &nbsp;
                              {item.dob
                                ? new Date(item.dob).toLocaleDateString(
                                    "en-US",
                                    {
                                      day: "2-digit",
                                      month: "short",
                                      year: "numeric",
                                    }
                                  )
                                : "NA"}
                            </span>
                            <span className="review-text text-sm md:text-base">
                              <span className="heading">
                                Relationship with Tenant:
                              </span>
                              &nbsp;
                              {item.relationship ? item.relationship : "NA"}
                            </span>
                            <span className="review-text text-sm md:text-base">
                              <span className="heading">Staying/Visiting:</span>
                              &nbsp;{item.type ? item.type : "NA"}
                            </span>
                            <span className="review-text text-sm md:text-base">
                              <span className="heading">PAN Number:</span>
                              &nbsp;{item.pan ? item.pan : "NA"}
                            </span>
                            <span className="review-text text-sm md:text-base">
                              <span className="heading">
                                Aadhar Card Number:
                              </span>
                              &nbsp;
                              {item.document_input ? item.document_input : "NA"}
                            </span>
                          </div>
                        </div>
                      </>
                    );
                  })}
                </div>
              </div>
            )}
            {data.occupant_details && data.occupant_details.length > 0 && (
              <div className="licensee_details pb-5">
                <h2 className="my-5 text-xl font-semibold text-[#00000] md:text-xl">
                  VI. SIGNATURES
                </h2>
                <div className="grid gap-2">
                  <h4 className="text-sm font-semibold text-[#000000]  md:text-xl">
                    Occupant 1
                  </h4>
                  <div className="review-list mt-2">
                    <table className="w-full border border-[#D9D9D9]">
                      {data.occupant_details.map((item: any, index: number) => {
                        return (
                          <>
                            <tr>
                              <td className="w-1/3 border border-[#D9D9D9] p-2">
                                <span className="text-sm font-semibold text-[#000000] md:text-base">
                                  Licensor’s Name
                                </span>
                              </td>
                              <td className="w-1/3 border  border-[#D9D9D9] p-2">
                                <span className="text-sm md:text-base">
                                  {item.name ? item.name : "NA"}
                                </span>
                              </td>
                              <td className="w-1/3 border border-[#D9D9D9] p-2"></td>
                            </tr>
                          </>
                        );
                      })}
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
