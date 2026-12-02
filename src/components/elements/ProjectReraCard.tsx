import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

interface ProjectReraCardProps {
  qrSrc: string;
  reraId: string;
  title: string;
  link: string;
  onViewDetails?: () => void;
}

export default function ProjectReraCard({
  qrSrc,
  reraId,
  title,
  link,
  onViewDetails,
}: ProjectReraCardProps) {
  return (
    <Card className="rounded-xl border border-gray-300 shadow-sm">
      <CardContent className="flex items-center justify-between px-2 py-2 sm:px-2 sm:py-2">
        <div className="flex items-center gap-2">
          {qrSrc && (
            <img
              src={`https://api.rezide.in/v1/admin/file/upload/${qrSrc}`}
              alt="QR Code"
              className="h-16 w-16 rounded object-contain"
            />
          )}
          <div>
            <p className="text-md font-semibold sm:text-base">{reraId}</p>
            <p className="text-md font-semibold text-gray-500">{title}</p>
          </div>
        </div>

        {link && (
          <Link
            target="_blank"
            href={`${link}`}
            // onClick={onViewDetails}
            className="text-sm sm:text-lg font-semibold text-blue-600"
          >
             <span className="sm:inline hidden">VIEW DETAILS</span>
            <span className="sm:hidden inline">VIEW</span>
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
