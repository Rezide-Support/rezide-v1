import React from "react";
import { IconContext } from "react-icons";
import { LuLoader, LuLoaderCircle } from "react-icons/lu";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const spinnerVariants = cva("text-muted-foreground animate-spin", {
  variants: {
    size: {
      default: "w-4 h-4",
      sm: "w-2 h-2",
      lg: "w-6 h-6",
      icon: "w-10 h-10",
    },
    defaultVariants: {
      size: "default",
    },
  },
});

interface SpinnerProps extends VariantProps<typeof spinnerVariants> {
  className?: string;
}

export const Spinner = React.forwardRef<{}, SpinnerProps>(
  ({ size, className }, ref) => {
    return (
      <IconContext.Provider
        value={{ className: cn(spinnerVariants({ size }), className) }}
      >
        <LuLoader />
      </IconContext.Provider>
    );
  }
);
Spinner.displayName = "Spinner";
