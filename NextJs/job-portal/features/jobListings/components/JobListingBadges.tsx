import { Badge } from "@/components/ui/badge";
import { JobListingTable } from "@/drizzle/schema";
import {
  formatExperienceLevel,
  formatJobListingLocation,
  formatJobType,
  formatLocationRequirement,
  formatWage,
} from "../lib/formatters";
import { InferSelectModel } from "drizzle-orm";
import { ComponentProps } from "react";
import {
  BanknoteIcon,
  BuildingIcon,
  GraduationCapIcon,
  HourglassIcon,
  MapPinIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type JobListing = InferSelectModel<typeof JobListingTable>;

export function JobListingBadges({
  jobListing: {
    wage,
    wageInterval,
    stateAbbreviation,
    city,
    type,
    locationRequirement,
    experienceLevel,
    isFeatured,
  },
  className,
}: {
  jobListing: Pick<
    JobListing,
    | "wage"
    | "wageInterval"
    | "stateAbbreviation"
    | "city"
    | "type"
    | "locationRequirement"
    | "experienceLevel"
    | "isFeatured"
  >;
  className?: string;
}) {
  const badgeProps = {
    variant: "outline",
    className,
  } satisfies ComponentProps<typeof Badge>;

  return (
    <>
      {isFeatured && (
        <Badge
          {...badgeProps}
          className={cn(
            className,
            "border-featured! bg-featured/50! text-featured-foreground!",
          )}
        >
          Featured
        </Badge>
      )}
      {wage != null && wageInterval != null && (
        <Badge {...badgeProps} className="py-3.5">
          <BanknoteIcon /> {formatWage(wage, wageInterval)}
        </Badge>
      )}
      {stateAbbreviation != null && city != null && (
        <Badge {...badgeProps} className="py-3.5">
          <MapPinIcon className="size-10" />{" "}
          {formatJobListingLocation(stateAbbreviation, city)}
        </Badge>
      )}
      <Badge {...badgeProps} className="py-3.5">
        <BuildingIcon /> {formatLocationRequirement(locationRequirement)}
      </Badge>
      <Badge {...badgeProps} className="py-3.5">
        <HourglassIcon /> {formatJobType(type)}
      </Badge>
      <Badge {...badgeProps} className="py-3.5">
        <GraduationCapIcon /> {formatExperienceLevel(experienceLevel)}
      </Badge>
    </>
  );
}
