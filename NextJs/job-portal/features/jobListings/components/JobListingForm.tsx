"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { jobListingSchema } from "../actions/schemas";
import z from "zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  experienceLevels,
  JobListingTable,
  jobListingTypes,
  locationRequirements,
  wageIntervals,
} from "@/drizzle/schema";
import {
  formatExperienceLevel,
  formatJobType,
  formatLocationRequirement,
  formatWageInterval,
} from "../lib/formatters";
import { StateSelectItems } from "./StateSelectItems";
import { MarkdownEditor } from "@/components/markdown/MarkdownEditor";
import { LoadingSwap } from "@/components/LoadingSwap";
import { createJobListing, updateJobListing } from "../actions/actions";

const NONE_SELECT_VALUE = "none";

export function JobListingForm({
  jobListing,
}: {
  jobListing?: Pick<
    typeof JobListingTable.$inferSelect,
    | "id"
    | "title"
    | "description"
    | "experienceLevel"
    | "type"
    | "locationRequirement"
    | "wage"
    | "wageInterval"
    | "stateAbbreviation"
    | "city"
  >;
}) {
  const form = useForm<z.infer<typeof jobListingSchema>>({
    resolver: zodResolver(jobListingSchema),
    defaultValues: jobListing ?? {
      title: "",
      description: "",
      experienceLevel: "junior",
      type: "full-time",
      locationRequirement: "in-office",
      wage: null,
      wageInterval: "yearly",
      stateAbbreviation: null,
      city: null,
    },
  });

  async function onSubmit(data: z.infer<typeof jobListingSchema>) {
    const action = jobListing ? updateJobListing.bind(null, jobListing.id) : createJobListing
    const res = await action(data);

    if (res?.error) {
      toast.error(res?.message);
    }
  }

  return (
    <>
      <form
        className="space-y-6 @container"
        id="job-listing-form"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FieldGroup>
          <div className="grid grid-cols-1 @md:grid-cols-2 gap-x-4 gap-y-6 items-start">
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="job-listing-form-title">
                    Title
                  </FieldLabel>
                  <Input
                    {...field}
                    id="job-listing-form-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Add job title..."
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <div className="flex flex-col gap-1.5 items-start justify-center">
              <div className="flex flex-row gap-1 items-center justify-center">
                <Controller
                  name="wage"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="job-listing-form-wage">
                        Wage
                      </FieldLabel>
                      <Input
                        {...field}
                        id="job-listing-form-wage"
                        className="rounded-r-none"
                        aria-invalid={fieldState.invalid}
                        type="number"
                        value={field.value ?? ""}
                        onChange={(e) =>
                          field.onChange(
                            isNaN(e.target.valueAsNumber)
                              ? null
                              : e.target.valueAsNumber,
                          )
                        }
                        placeholder="Enter wage"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="wageInterval"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        className="opacity-0"
                        htmlFor="job-listing-form-wage-interval"
                      >
                        Wage Interval
                      </FieldLabel>
                      <Select
                        onValueChange={(val) => field.onChange(val ?? null)}
                        value={field.value ?? ""}
                      >
                        <SelectTrigger className="rounded-l-none">
                          / <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {wageIntervals.map((interval) => (
                            <SelectItem key={interval} value={interval}>
                              {formatWageInterval(interval)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>
              <span className="text-xs ml-1 text-muted-foreground">
                Optional
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 @md:grid-cols-2 gap-x-4 gap-y-6 items-start">
            <div className="grid grid-cols-1 @xs:grid-cols-2 gap-x-1 gap-y-6 items-start">
              <Controller
                name="city"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="job-listing-form-title">
                      City
                    </FieldLabel>
                    <Input
                      {...field}
                      value={field.value ?? ""}
                      className="rounded-r-none"
                      id="job-listing-form-city"
                      aria-invalid={fieldState.invalid}
                      placeholder="Add city"
                      autoComplete="off"
                    />
                    <span
                      className={`text-xs ml-1 text-muted-foreground ${form.watch("locationRequirement") !== "remote" && "hidden"}`}
                    >
                      Optional
                    </span>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="stateAbbreviation"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="job-listing-form-state-abbreviation">
                      State Abbreviation
                    </FieldLabel>
                    <Select
                      onValueChange={(val) =>
                        field.onChange(val === NONE_SELECT_VALUE ? null : val)
                      }
                      value={field.value ?? ""}
                    >
                      <SelectTrigger className="w-full rounded-l-none">
                        <SelectValue className="pl-0.5" />
                      </SelectTrigger>
                      <SelectContent>
                        {field.value !== null && (
                          <SelectItem
                            value={NONE_SELECT_VALUE}
                            className="text-muted-foreground"
                          >
                            Clear
                          </SelectItem>
                        )}
                        <StateSelectItems />
                      </SelectContent>
                    </Select>
                    <span
                      className={`text-xs ml-1 text-muted-foreground ${form.watch("locationRequirement") !== "remote" && "hidden"}`}
                    >
                      Optional
                    </span>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>

            <Controller
              name="locationRequirement"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="job-listing-form-location-requirement">
                    Location Requirement
                  </FieldLabel>
                  <Select
                    onValueChange={(val) => field.onChange(val)}
                    value={field.value ?? ""}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue className="pl-0.5" />
                    </SelectTrigger>
                    <SelectContent>
                      {locationRequirements.map((lr) => (
                        <SelectItem key={lr} value={lr}>
                          {formatLocationRequirement(lr)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
          <div className="grid grid-cols-1 @md:grid-cols-2 gap-x-4 gap-y-6 items-start">
            <Controller
              name="type"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="job-listing-form-job-type">
                    Job Type
                  </FieldLabel>
                  <Select
                    onValueChange={(val) => field.onChange(val)}
                    value={field.value}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue className="pl-0.5" />
                    </SelectTrigger>
                    <SelectContent>
                      {jobListingTypes.map((jl) => (
                        <SelectItem key={jl} value={jl}>
                          {formatJobType(jl)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="experienceLevel"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="job-listing-form-experience-level">
                    Experience Level
                  </FieldLabel>
                  <Select
                    onValueChange={(val) => field.onChange(val)}
                    value={field.value}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue className="pl-0.5" />
                    </SelectTrigger>
                    <SelectContent>
                      {experienceLevels.map((el) => (
                        <SelectItem key={el} value={el}>
                          {formatExperienceLevel(el)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
          <div className="grid grid-cols-1 @md:grid-cols-2 gap-x-4 gap-y-6 items-start"></div>
          <Controller
            name="description"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field className="-mt-2" data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="job-listing-form-description">
                  Description
                </FieldLabel>
                <MarkdownEditor
                  {...field}
                  markdown={field.value}
                  className="mdxeditor"
                />
                <FieldDescription className="text-xs text-muted-foreground ml-1.5">
                  Click on submit to add job listing.
                </FieldDescription>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </form>
      <div className="mt-6">
        <Field
          className="flex items-center justify-center gap-1.5"
          orientation="horizontal"
        >
          <Button
            disabled={form.formState.isSubmitting}
            className="w-1/2"
            type="button"
            variant="outline"
            onClick={() => form.reset()}
          >
            Reset
          </Button>
          <Button
            disabled={form.formState.isSubmitting}
            className="w-1/2"
            type="submit"
            form="job-listing-form"
          >
            <LoadingSwap isLoading={form.formState.isSubmitting}>
              Submit
            </LoadingSwap>
          </Button>
        </Field>
      </div>
    </>
  );
}
