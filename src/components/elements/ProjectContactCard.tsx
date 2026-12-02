"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "../ui/scroll-area";
import { Input } from "../ui/input";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
    useLazyGetDeveloperByIDQuery,
    useSubmitDeveloperContactLeadMutation,
} from "@/lib/slice/api/developerApiSlice";
import { DialogClose } from "../ui/dialog";
import { DrawerClose } from "../ui/drawer";

interface ProjectContactCardProps {
    developerName: string;
    contact: string;
    email: string;
    userInfo: any;
    developerId?: string;
    projectName?: string;
    projectLocation?: string;
    budgetMin?: string;
    budgetMax?: string;
    pageUrl?: string;
    source?: string;
}

export type ProjectContactInputs = {
    name: string;
    mobile: string;
    email: string;
    reasonToBuy?: string;
    propertyBroker?: boolean;
    needPropertyTime?: string;
    interestedHomeLoan?: boolean;
    interestedSiteVisits?: boolean;
    terms: boolean;
}

export function ProjectContactCard({
    developerName,
    contact,
    email,
    userInfo,
    developerId,
    projectName,
    projectLocation,
    budgetMin,
    budgetMax,
    pageUrl,
    source,
}: ProjectContactCardProps) {
    const {
        register,
        unregister,
        watch,
        handleSubmit,
        control,
        clearErrors,
        formState: { errors }
    } = useForm<ProjectContactInputs>({
        defaultValues: {
            name: userInfo ? userInfo?.data?.firstname + " " + userInfo?.data?.lastname : "",
            mobile: userInfo?.data?.phone || "",
            email: userInfo?.data?.email || "",
            propertyBroker: undefined,
        }
    });

    const [fetchDeveloperDetails, { isFetching: isDeveloperLoading }]
        = useLazyGetDeveloperByIDQuery();
    const [submitDeveloperLead, { isLoading: isLeadSubmitting }]
        = useSubmitDeveloperContactLeadMutation();
    const [developerDetails, setDeveloperDetails] = useState<any>(null);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [showContactInfo, setShowContactInfo] = useState(false);
    const resolvedPageUrl = useMemo(() => {
        if (pageUrl && pageUrl.trim().length > 0) {
            return pageUrl;
        }
        if (typeof window !== "undefined") {
            return window.location.href;
        }
        return "";
    }, [pageUrl]);
    const leadSource = source || "Rezide.in contact widget";

    useEffect(() => {
        console.log("[ProjectContactCard] Mounted with developerId:", developerId);
    }, [developerId]);

    const onSubmit: SubmitHandler<ProjectContactInputs> = async (formData) => {
        console.log("[ProjectContactCard] Submit triggered with values:", formData);
        setSubmitError(null);

        const propertyNeedLabel = formData.needPropertyTime
            ? needPropertyTimeApiLabelMap[formData.needPropertyTime] ||
              needPropertyTimeLabelMap[formData.needPropertyTime] ||
              formData.needPropertyTime
            : "";
        const reasonToBuyLabel = formData.reasonToBuy
            ? reasonToBuyLabelMap[formData.reasonToBuy] || formData.reasonToBuy
            : "";
        const propertyBrokerStatus =
            typeof formData.propertyBroker === "boolean"
                ? formData.propertyBroker
                    ? "Yes"
                    : "No"
                : "";

        const leadPayload: Record<string, any> = {
            name: formData.name?.trim() || "",
            mobile: formData.mobile?.trim() || "",
            email: formData.email?.trim() || "",
            developerName: developerName || "",
            projectName: projectName || "",
            needPropertyIn: propertyNeedLabel,
            reasonToBuy: reasonToBuyLabel,
            isPropertyBroker: propertyBrokerStatus,
            location: projectLocation || "",
            homeLoanInterest: Boolean(formData.interestedHomeLoan),
            siteVisitInterest: Boolean(formData.interestedSiteVisits),
            pageUrl: resolvedPageUrl,
            source: leadSource,
        };
        if (propertyBrokerStatus !== "Yes") {
            leadPayload.budgetMin = budgetMin || "";
            leadPayload.budgetMax = budgetMax || "";
        }

        try {
            console.log("[ProjectContactCard] Submitting developer contact lead:", leadPayload);
            await submitDeveloperLead(leadPayload).unwrap();
        } catch (leadError) {
            console.error("[ProjectContactCard] Failed to submit developer contact lead", leadError);
        }

        if (!developerId) {
            console.warn("[ProjectContactCard] Missing developerId, cannot fetch contact details.");
            setSubmitError("Developer details are not available for this project.");
            return;
        }

        try {
            console.log("[ProjectContactCard] Fetching developer details for:", developerId);
            const response = await fetchDeveloperDetails({ id: developerId }).unwrap();
            console.log("[ProjectContactCard] Developer details fetched successfully:", response);
            setDeveloperDetails(response);
            setShowContactInfo(true);
        } catch (error) {
            console.error("[ProjectContactCard] Failed to fetch developer details", error);
            setSubmitError("Unable to fetch contact details. Please try again.");
        }
    }

    const handleValidationError = (formErrors: any) => {
        console.warn("[ProjectContactCard] Validation errors:", formErrors);
    };

    const reasonToBuyOptions = [
        { label: "Investment", value: "investment" },
        { label: "Self Use", value: "self-use" },
    ];
    const reasonToBuyLabelMap = reasonToBuyOptions.reduce((acc, option) => {
        acc[option.value] = option.label;
        return acc;
    }, {} as Record<string, string>);

    const propertyBrokerOptions = [
        { label: "No", value: false },
        { label: "Yes", value: true },
    ];

    const needPropertyTimeOptions = [
        { label: "< 3 months", value: "three" },
        { label: "< 6 months", value: "six" },
        { label: "6+ months", value: "six-plus" },
    ];
    const needPropertyTimeLabelMap = needPropertyTimeOptions.reduce((acc, option) => {
        acc[option.value] = option.label;
        return acc;
    }, {} as Record<string, string>);
    const needPropertyTimeApiLabelMap: Record<string, string> = {
        three: "Less than 3 months",
        six: "Less than 6 months",
        "six-plus": "More than 6 months",
    };

    const propertyBrokerWatch = watch("propertyBroker");
    const isSubmitting = isDeveloperLoading || isLeadSubmitting;

    useEffect(() => {
        if (propertyBrokerWatch) {
            unregister(["reasonToBuy", "needPropertyTime", "interestedHomeLoan", "interestedSiteVisits"]);
        } else {
            register("reasonToBuy");
            register("needPropertyTime");
            register("interestedHomeLoan");
            register("interestedSiteVisits");
        }
    }, [register, unregister, propertyBrokerWatch]);

    useEffect(() => {
        console.log("[ProjectContactCard] developerId changed, resetting state:", developerId);
        setDeveloperDetails(null);
        setShowContactInfo(false);
        setSubmitError(null);
    }, [developerId]);

    const contactList = developerDetails?.contact_details?.contact || [];
    const developerGeneral = developerDetails?.general_information;
    const developerAddress = developerDetails?.contact_details?.address?.[0];

    const getLabelValue = (value: any) => {
        if (value === null || value === undefined) {
            return "";
        }
        if (typeof value === "string" || typeof value === "number") {
            return `${value}`;
        }
        if (typeof value === "object") {
            return value?.label || value?.value || value?.name || "";
        }
        return "";
    };

    const developerPrimaryName = useMemo(() => {
        return developerGeneral?.developer_name || developerName;
    }, [developerGeneral, developerName]);

    const primaryContactNumber =
        contactList && contactList.length > 0
            ? contactList[0]?.contact_number
            : "";

    const handleCallNow = () => {
        if (!primaryContactNumber) return;
        if (typeof window !== "undefined") {
            console.log("[ProjectContactCard] Initiating call to:", primaryContactNumber);
            window.location.href = `tel:${primaryContactNumber}`;
        }
    };

    if (showContactInfo && developerDetails) {
        return (
            <ScrollArea className="">
                <div className="flex w-full flex-col gap-4 p-4">
                    <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Developer</p>
                        <p className="text-lg font-semibold text-gray-900">{developerPrimaryName}</p>
                        {developerGeneral?.legal_name && (
                            <p className="text-sm text-gray-500">{developerGeneral.legal_name}</p>
                        )}
                        {developerGeneral?.description && (
                            <p className="mt-2 text-sm text-gray-600">{developerGeneral.description}</p>
                        )}
                        <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-500">
                            {developerGeneral?.cin && <span>CIN: {developerGeneral.cin}</span>}
                            {developerGeneral?.estd_year && <span>Since {developerGeneral.estd_year}</span>}
                        </div>
                    </div>

                    <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
                        <p className="text-base font-semibold text-gray-900">Contact details</p>
                        <p className="text-sm text-gray-500">Reach out directly to the sponsor</p>
                        <div className="mt-4 grid gap-4 md:grid-cols-2">
                            {contactList.length > 0 ? (
                                contactList.map((contactInfo: any) => (
                                    <div
                                        key={contactInfo?._id || contactInfo?.contact_number || contactInfo?.email_id}
                                        className="flex flex-col gap-2 rounded-2xl border border-gray-200 bg-gray-50 p-4"
                                    >
                                        <p className="text-sm font-semibold text-gray-900">
                                            {contactInfo?.name || "Representative"}
                                        </p>
                                        {contactInfo?.contact_number && (
                                            <Link
                                                href={`tel:${contactInfo.contact_number}`}
                                                className="text-base font-bold text-primary"
                                            >
                                                {contactInfo.contact_number}
                                            </Link>
                                        )}
                                        {contactInfo?.email_id && (
                                            <Link
                                                href={`mailto:${contactInfo.email_id}`}
                                                className="text-xs text-gray-500 underline underline-offset-2"
                                            >
                                                {contactInfo.email_id}
                                            </Link>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <p className="col-span-2 text-sm text-gray-500">
                                    Contact details not available for this developer.
                                </p>
                            )}
                        </div>
                    </div>

                    {developerAddress && (
                        <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
                            <p className="text-base font-semibold text-gray-900">Primary office</p>
                            <div className="mt-2 text-sm text-gray-600">
                                {developerAddress?.address_type?.label && (
                                    <p className="text-xs uppercase tracking-wide text-gray-500">
                                        {developerAddress.address_type.label}
                                    </p>
                                )}
                                {developerAddress?.line_1 && <p>{developerAddress.line_1}</p>}
                                {developerAddress?.line_2 && <p>{developerAddress.line_2}</p>}
                                <p>
                                    {[
                                        getLabelValue(developerAddress?.locality),
                                        getLabelValue(developerAddress?.city),
                                        getLabelValue(developerAddress?.state),
                                        getLabelValue(developerAddress?.country),
                                        getLabelValue(developerAddress?.pincode),
                                    ]
                                        .filter(Boolean)
                                        .join(", ")}
                                </p>
                            </div>
                        </div>
                    )}

                    <div className="flex flex-col gap-2 sm:flex-row">
                        <DialogClose asChild>
                            <DrawerClose asChild>
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="w-full rounded-2xl border-gray-300"
                                >
                                    Close
                                </Button>
                            </DrawerClose>
                        </DialogClose>
                        {/*
                        {primaryContactNumber && (
                            <Button
                                type="button"
                                variant="default"
                                className="w-full rounded-2xl bg-primary text-white"
                                onClick={handleCallNow}
                            >
                                Call now
                            </Button>
                        )}
                        */}
                    </div>
                </div>
            </ScrollArea>
        );
    }

    return (
        <ScrollArea className="">
            <form className="w-full flex flex-col justify-center items-center" onSubmit={handleSubmit(onSubmit, handleValidationError)}>
                <div className="grid grid-cols-1 sm:grid-cols-2 w-full gap-4 p-2">
                    {/* left side */}
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-2 w-full border border-gray-300 p-4 rounded-2xl">
                            <p className="font-semibold text-xs lg:text-base">Advertised by Developer</p>
                            {
                                contact && (
                                    <span className="flex flex-col lg:flex-row lg:gap-4 lg:items-center">
                                        <Link href={`tel:${contact}`} className="text-xs lg:text-base font-semibold">{contact}</Link>
                                        {
                                            email && (
                                                <>
                                                    <hr className="border hidden lg:block border-gray-300 h-4" />
                                                    <Link href={`mailto:${email}`} className="text-xs lg:text-base font-semibold">{email}</Link>
                                                </>
                                            )
                                        }
                                    </span>
                                )
                            }
                            <p className="font-medium uppercase text-sm lg:text-base text-gray-400">{developerName}</p>
                        </div>
                        <h3 className="font-semibold text-gray-800 text-xs lg:text-base">Fill the below form to get sponsor contact info.</h3>
                        {/* Name */}
                        <Input placeholder="Name" className={cn("border border-gray-300 text-xs lg:text-base rounded-2xl py-6", errors.name && "border-red-400")} {...register("name", { required: true })} />
                        {errors.name && <span className="text-xs text-red-600 mb-2 ">Name cannot be empty</span>}

                        {/* Mobile */}
                        <Input placeholder="Mobile No." className={cn("border text-xs lg:text-base border-gray-300 rounded-2xl py-6", errors.mobile && "border-red-400")} {...register("mobile", { required: true })} />
                        {errors.mobile && <span className="text-xs text-red-600 mb-2">Mobile cannot be empty</span>}

                        {/* Email */}
                        <Input placeholder="Email" className={cn("border text-xs lg:text-base border-gray-300 rounded-2xl py-6", errors.email && "border-red-400")} {...register("email", { required: true })} />
                        {errors.email && <span className="text-xs text-red-600 mb-2">Email cannot be empty</span>}

                    </div>

                    {/* right side */}
                    <div>
                        {/* Property Broker */}
                        <Controller
                            name="propertyBroker"
                            control={control}
                            rules={{
                                validate: (value) =>
                                    value === true || value === false || "Please specify if you are a broker",
                            }}
                            render={({ field }) => (
                                <div className="my-2">
                                    <p className={cn("text-gray-800 font-semibold text-xs lg:text-base mb-2", errors.propertyBroker && "text-red-500")}>Are you a property broker*</p>
                                    <div className="flex gap-2">
                                        {
                                            propertyBrokerOptions.map((option, index) => (
                                                <Button
                                                    type="button"
                                                    key={index}
                                                    variant="outline"
                                                    className={cn(
                                                        "py-4 w-full rounded-full bg-gray-50 border border-gray-200",
                                                        field.value as unknown === option.value && "bg-primary text-white hover:bg-primary/90 hover:text-white",
                                                        errors.propertyBroker && typeof field.value !== "boolean" && "border-red-400"
                                                    )}
                                                    onClick={() => field.onChange(option.value)}
                                                >{option.label}</Button>
                                            ))
                                        }
                                    </div>
                                    {errors.propertyBroker && <p className="text-xs text-red-500 mt-2">{errors.propertyBroker.message}</p>}
                                </div>
                            )} />


                        {
                            !propertyBrokerWatch ? (
                                <>
                                    {/* Reason to buy */}
                                    <Controller
                                        name="reasonToBuy"
                                        control={control}
                                        rules={
                                            propertyBrokerWatch
                                                ? {}
                                                : { required: "Reason to buy cannot be empty" }
                                        }
                                        render={({ field }) => (
                                            <div className="my-2">
                                                <p className={cn("text-gray-800 font-semibold text-xs lg:text-base mb-2", errors.reasonToBuy && "text-red-500")}>Reason to buy*</p>
                                                <div className="flex gap-2">
                                                    {reasonToBuyOptions.map((option) => (
                                                        <Button
                                                            type="button"
                                                            key={option.value}
                                                            variant="outline"
                                                            className={cn(
                                                                "py-4 w-full rounded-full bg-gray-50 border border-gray-200",
                                                                field.value && (field.value as unknown) === option.value && "bg-primary text-white hover:bg-primary/90 hover:text-white",
                                                                errors.reasonToBuy && (!field.value || (field.value as unknown) !== option.value) && "border-red-400"
                                                            )}
                                                            onClick={() => {
                                                                field.onChange(option.value);
                                                                clearErrors("reasonToBuy");
                                                            }}
                                                        >
                                                            {option.label}
                                                        </Button>
                                                    ))}
                                                </div>
                                                {errors && errors.reasonToBuy && <p className="text-red-400 text-xs mt-2">{errors.reasonToBuy.message}</p>}
                                            </div>
                                        )} />


                                    {/* Need property in */}
                                    <Controller
                                        name="needPropertyTime"
                                        control={control}
                                        render={({ field }) => (
                                            <div className="my-2">
                                                <p className="text-gray-800 font-semibold text-xs lg:text-base">Need property in</p>
                                                <p className="text-gray-400 text-xs lg:text-base mb-2">Help us get you the best property by entering below details.</p>
                                                <div className="flex gap-2">
                                                    {
                                                        needPropertyTimeOptions.map((option) => (
                                                            <Button
                                                                type="button"
                                                                key={option.value}
                                                                variant="outline"
                                                                className={cn("py-4 text-xs lg:text-base w-full rounded-full bg-gray-50 border border-gray-200", field.value && field.value === option.value && "bg-primary text-white hover:bg-primary/90 hover:text-white")}
                                                                onClick={() => field.onChange(option.value)}
                                                            >{option.label}</Button>
                                                        ))
                                                    }
                                                </div>
                                            </div>
                                        )}
                                    />
                                </>
                            ) : null
                        }

                        {/* Reason to buy */}
                        <div className="flex flex-col gap-2 my-6">
                            {
                                !propertyBrokerWatch && (
                                    <>
                                        {/* Home loan */}
                                        <div className="flex space-x-2 items-center">
                                            <Checkbox id="interested-home-loan" {...register("interestedHomeLoan")} />
                                            <Label htmlFor="interested-home-loan" className="text-xs lg:text-xs text-gray-400  text-nowrap">I am interested in home loan</Label>
                                        </div>

                                        {/* Site visits */}
                                        <div className="flex space-x-2 items-center">
                                            <Checkbox id="interested-site-visits" {...register("interestedSiteVisits")} />
                                            <Label htmlFor="interested-site-visits" className="text-xs lg:text-xs text-gray-400  text-nowrap">I am interested in site visits</Label>
                                        </div>
                                    </>
                                )
                            }

                            {/* Terms and conditions */}
                            <div className="flex space-x-2 items-center">
                                <Controller
                                    name="terms"
                                    control={control}
                                    rules={{ required: "You must accept the terms & conditions" }}
                                    render={({ field }) => (
                                        <>
                                            <Checkbox
                                                id="terms-conditions"
                                                className={cn(errors.terms && "border-red-400")}
                                                checked={field.value}
                                                onCheckedChange={field.onChange}
                                            />
                                            <Label htmlFor="terms-conditions" className={cn("text-xs lg:text-xs text-gray-400  text-nowrap", errors.terms && "text-red-400")}>I agree to the Terms & Conditions and Privacy Policy</Label>
                                        </>
                                    )} />
                            </div>
                            {errors && errors.terms && <p className="text-red-400 text-xs">{errors.terms.message}</p>}
                        </div>

                    </div>
                </div>
                {/* Submit */}
                {submitError && <p className="text-xs text-red-500 mb-4">{submitError}</p>}
                <Button type="submit" variant={"default"} className="w-auto bg-primary py-6 rounded-xl" disabled={isSubmitting}>
                    {isSubmitting ? "Processing..." : "Get Contact Details"}
                </Button>

                {
                    developerDetails && (
                        <div className="w-full mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                            <p className="text-base font-semibold text-gray-800">Contact information</p>
                            <p className="text-sm text-gray-500">{developerGeneral?.developer_name || developerName}</p>
                            <div className="mt-4 space-y-3">
                                {contactList.length > 0 ? contactList.map((contactInfo: any) => (
                                    <div key={contactInfo?._id || contactInfo?.contact_number} className="flex flex-col gap-1 rounded-xl border border-gray-200 bg-white p-3">
                                        <div className="flex justify-between gap-4">
                                            <p className="text-sm font-semibold text-gray-800">{contactInfo?.name || "Contact"}</p>
                                            {contactInfo?.contact_number && (
                                                <Link href={`tel:${contactInfo.contact_number}`} className="text-sm font-semibold text-primary">
                                                    {contactInfo.contact_number}
                                                </Link>
                                            )}
                                        </div>
                                        {contactInfo?.email_id && (
                                            <Link href={`mailto:${contactInfo.email_id}`} className="text-xs text-gray-500">{contactInfo.email_id}</Link>
                                        )}
                                    </div>
                                )) : (
                                    <p className="text-sm text-gray-500">Contact details not available.</p>
                                )}
                            </div>
                            {developerAddress && (
                                <div className="mt-4 rounded-xl border border-dashed border-gray-300 bg-white p-3">
                                    <p className="text-sm font-semibold text-gray-800">Address</p>
                                    {developerAddress?.line_1 && (
                                        <p className="text-xs text-gray-600">{developerAddress?.line_1}</p>
                                    )}
                                    {developerAddress?.line_2 && (
                                        <p className="text-xs text-gray-600">{developerAddress?.line_2}</p>
                                    )}
                                    <p className="text-xs text-gray-600">
                                        {[
                                            getLabelValue(developerAddress?.locality),
                                            getLabelValue(developerAddress?.city),
                                            getLabelValue(developerAddress?.state),
                                            getLabelValue(developerAddress?.country),
                                            getLabelValue(developerAddress?.pincode),
                                        ]
                                            .filter(Boolean)
                                            .join(", ")}
                                    </p>
                                </div>
                            )}
                        </div>
                    )
                }
            </form>
        </ScrollArea>
    );
}
