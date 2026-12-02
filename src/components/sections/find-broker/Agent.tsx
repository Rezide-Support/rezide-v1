"use client";

import React from "react";
import AgentProfileTwo from "./AgentProfileTwo";
import AgentProfile from "./AgentProfile";

interface AgentProps {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export default function Agent(props: AgentProps) {
  const { params, searchParams } = props;

  const { slug } = params;

  return <AgentProfile params={params} searchParams={searchParams} />;
}
