import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import { Broker } from "@/app/(client)/kiosk/[project]/active-brokers/page";
import { Checkbox } from "../ui/checkbox";
import { Icon } from "../elements/Icon";
import { Label } from "../ui/label";
dayjs.extend(isSameOrAfter);

type CardComponentProps = {
  broker: Broker;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
};

const ActiveBrokerCardItem: React.FC<CardComponentProps> = ({
  className,
  broker,
  onClick = () => {},
  selected = false,
}) => {
  return (
    <>
      <Card
        className={cn(
          "overflow-hidden rounded-[40px] p-6",
          selected && "bg-black",
          className
        )}
        onClick={onClick}
      >
        <div className="relative flex w-full items-center border-b-2 border-gray-300 pb-8">
          {!broker.logo ? (
            <div className="me-4 h-28 w-28 rounded-xl bg-gray-300"></div>
          ) : (
            <div className="relative me-4 h-28 w-28 overflow-hidden rounded-lg bg-gray-300">
              <Image
                src={`${broker.logo}`}
                className="rounded-lg bg-secondary object-contain"
                alt="broker logo"
                priority
                fill
              />
            </div>
          )}
          <div className="flex flex-col">
            <h2
              className={cn(
                "text-3xl font-bold uppercase leading-snug text-black",
                selected && "text-white"
              )}
            >
              {broker.name}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 border-b-2 border-gray-300 py-4">
          <div>
            <h2 className="mb-4 text-2xl font-medium uppercase text-gray-400">
              Operating Since
            </h2>
            <h2
              className={cn(
                "mb-4 text-2xl font-medium text-black",
                selected && "text-white"
              )}
            >
              {broker.operating}
            </h2>
          </div>
          <div>
            <h2 className="mb-4 text-2xl font-medium uppercase text-gray-400">
              Team members
            </h2>
            <h2
              className={cn(
                "mb-4 text-2xl font-medium text-black",
                selected && "text-white"
              )}
            >
              {broker.team}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 border-b-2 border-gray-300 py-4">
          <div>
            <h2 className="mb-4 text-2xl font-medium uppercase text-gray-400">
              Active Listings
            </h2>
            <h2
              className={cn(
                "mb-4 text-2xl font-medium text-black",
                selected && "text-white"
              )}
            >
              {broker.sale + broker.rental}
            </h2>
          </div>
          <div>
            <h2 className="mb-4 text-2xl font-medium uppercase text-gray-400">
              Operates from
            </h2>
            <h2
              className={cn(
                "mb-4 text-2xl font-medium uppercase text-black",
                selected && "text-white"
              )}
            >
              {broker.operate_from}
            </h2>
          </div>
        </div>

        <div className="py-4">
          <h2 className="mb-4 text-2xl font-medium uppercase text-gray-400">
            Team
          </h2>
          <div className="grid grid-cols-2 justify-between gap-2">
            <div className="flex items-center">
              {broker?.team_members?.[0]?.image ? (
                <div className="relative me-2 h-16 w-16 rounded-lg bg-gray-300">
                  <Image
                    src={`${broker?.team_members?.[0]?.image}`}
                    className="rounded-lg bg-secondary object-contain"
                    alt="broker logo"
                    priority
                    fill
                  />
                </div>
              ) : (
                <div className="me-2 h-16 w-16 rounded-lg bg-gray-300" />
              )}
              <div className="relative flex flex-col justify-center">
                <h2
                  className={cn(
                    "text-2xl font-medium uppercase text-black",
                    selected && "text-white"
                  )}
                >
                  {broker?.team_members?.[0].name}
                </h2>
              </div>
            </div>
            <div className="justify-self-end">
              <Checkbox
                className="peer hidden"
                // checked={field.value?.includes(value)}
                checked={selected}
                id={`input-agent-${broker.name.replace(/[.\s]/g, "-")}`}
                onCheckedChange={() => {
                  onClick();
                }}
              />
              <Label
                htmlFor={`input-agent-${broker.name.replace(/[.\s]/g, "-")}`}
                className="group flex cursor-pointer items-center justify-center gap-x-4 text-4xl uppercase"
              >
                <span className="relative aspect-square h-12 w-12 rounded-full border-2 border-primary p-2 text-primary shadow focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 peer-aria-checked:group-[]:border-primary-foreground">
                  {selected && (
                    <Icon name="FaCheck" className="h-full w-full text-white" />
                  )}
                </span>
              </Label>
            </div>
          </div>
        </div>
      </Card>
    </>
  );
};

export default ActiveBrokerCardItem;
