import Divider from "@/components/Divider";
import ProjectsSection from "@/components/ProjectsSection";

export default function page() {
  return (
    <div className="mb-10">
      <div className="flex flex-col px-[4%] my-12 gap-5 items-start md:gap-3 mb-9">
        <h2 className="text-5xl tracking-tight font-semibold text-foreground md:text-5xl lg:text-8xl">
          My <span className="text-primary">Projects</span>
        </h2>
        <div className="h-1 w-45 bg-primary rounded-full md:mx-0" />
        <span className="text-muted-foreground">
          Shipping ideas since day one — turning concepts into real, usable products through thoughtful design, clean code, and relentless execution. From early sketches to final launch, I focus on building solutions that deliver impact, create value, and actually get shipped.
        </span>
      </div>
      <Divider className={"my-16"} />
      <ProjectsSection />
    </div>
  );
}
