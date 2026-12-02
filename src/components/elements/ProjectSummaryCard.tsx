import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatItem {
  label: string;
  value: string;
  extraContent?: React.ReactNode;
}

interface ProjectSummaryCardProps {
  data: StatItem[];
  // title:string;
}

export default function ProjectSummaryCard({ data }: ProjectSummaryCardProps) {
  return (
    <Card className="h-full rounded-2xl border border-gray-300 py-2 shadow-none">
      <CardContent className="grid grid-cols-1 gap-6 px-6 py-6 sm:grid-cols-2">
        {data.map((item, index) => (
          <div
            key={index}
            className={cn(
              "flex flex-row items-start justify-between gap-2",
              "sm:flex-col sm:items-center sm:justify-center sm:gap-1 sm:text-center"
            )}
          >
            <p className="text-sm text-gray-500">{item.label}</p>

            {/* Wrap value + extraContent in a vertical stack */}
            <div className="flex min-w-0 flex-col items-end text-right sm:items-center sm:text-center">
              <p className="break-words text-sm font-semibold text-black lg:text-xl">
                {item.value}
              </p>
              {item.extraContent && (
                <div className="mt-1 break-words">
                  {item.extraContent}
                </div>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
