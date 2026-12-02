"use client";

import React from "react";
import BrokerProfile from "./BrokerProfile";
import AgentProfile from "./AgentProfile";

interface BrokerProps {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export default function Broker(props: BrokerProps) {
  const { params, searchParams } = props;

  const { slug } = params;

  if (slug.length === 1) {
    return <BrokerProfile params={params} searchParams={searchParams} />;
  } else if (slug.length === 2) {
    return <AgentProfile params={params} searchParams={searchParams} />;
  }

  return null;
}
