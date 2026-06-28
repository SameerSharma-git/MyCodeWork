import {
  experienceLevel,
  jobListingStatus,
  jobListingType,
  locationRequirement,
  wageInterval,
} from "@/drizzle/schema";

export function formatWageInterval(interval: wageInterval) {
  switch (interval) {
    case "hourly":
      return "Hour";
    case "yearly":
      return "Year";
    default:
      throw new Error(`Invalid Wage Interval ${interval satisfies never}`);
  }
}

export function formatLocationRequirement(
  locationRequirement: locationRequirement,
) {
  switch (locationRequirement) {
    case "remote":
      return "Remote";
    case "in-office":
      return "In Office";
    case "hybrid":
      return "Hybrid";
    default:
      throw new Error(
        `Unknown location requirement ${locationRequirement satisfies never}`,
      );
  }
}

export function formatJobType(jobType: jobListingType) {
  switch (jobType) {
    case "internship":
      return "Inernship";
    case "part-time":
      return "Part Time";
    case "full-time":
      return "Full Time";
    default:
      throw new Error(`Unknown Job Type ${jobType satisfies never}`);
  }
}

export function formatExperienceLevel(experienceLevel: experienceLevel) {
  switch (experienceLevel) {
    case "junior":
      return "Junior";
    case "mid-level":
      return "Mid Level";
    case "senior":
      return "Senior";
    default:
      throw new Error(
        `Unknown Experience Level ${experienceLevel satisfies never}`,
      );
  }
}

export function formatJobListingStatus(jobListingStatus: jobListingStatus) {
  switch (jobListingStatus) {
    case "draft":
      return "Draft";
    case "delisted":
      return "Delisted";
    case "published":
      return "Published";
    default:
      throw new Error(
        `Unknown Job Listing Status ${jobListingStatus satisfies never}`,
      );
  }
}

export function formatWage(wage: number, wageInterval: wageInterval) {
  const wageFormatter = Intl.NumberFormat("en-Us", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  });

  switch (wageInterval) {
    case "hourly":
      return `${wageFormatter.format(wage)} / hr`;
    case "yearly":
      return wageFormatter.format(wage);
    default:
      throw new Error(
        `Unknown Wage Interval ${wageInterval satisfies never}`,
      );
  }
}


export function formatJobListingLocation(stateAbbreviation: string | null, city: string | null) {
  if (!city && !stateAbbreviation) return null

  let locationParts = []
  if (city) locationParts.push(city)
  if (stateAbbreviation) locationParts.push(stateAbbreviation.toUpperCase())

  return locationParts.join(", ")
}