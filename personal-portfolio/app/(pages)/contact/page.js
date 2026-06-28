import ContactBento from "@/components/ContactBento";
import Divider from "@/components/Divider";
import ContactForm from "@/components/shadcn-space/blocks/contact-01/contact-form";
import { CanvasCrowd } from "@/components/skipper-ui/CanvasCrowd";

export default function page() {
  return (
    <>
      <div className="flex flex-col gap-6 items-start container mx-auto px-[4%] lg:px-[10%] my-12 lg:my-18 mb-9">
        <h2 className="text-4xl tracking-tight font-semibold text-foreground md:text-5xl lg:text-8xl">
          Have a <span className="text-primary">Project ?</span>
        </h2>
        <div className="h-1 w-40 bg-primary rounded-full text-xl" />
        <span className="text-muted-foreground">
          In a fast-moving world where every day feels packed, not everyone has
          the time or the technical skills to bring their ideas to life. That’s
          where I step in. I turn your concepts into clean, professional results
          with care and precision — so you don’t have to stress, struggle, or
          figure it out alone.
        </span>
      </div>

      <div className="my-12 mask-[linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]">
        <CanvasCrowd />
      </div>
      <Divider className={"mt-3"} />

      <div className="flex flex-col gap-6 items-start container mx-auto px-[4%] lg:px-[10%] mt-16 md:mb-4">
        <h2 className="text-3xl tracking-tight font-semibold text-foreground md:text-4xl lg:text-7xl">
          Reach <span className="text-primary">Out</span>
        </h2>
        <div className="h-1 w-40 bg-primary rounded-full text-xl" />
        {/* <span className="text-muted-foreground">
          Whether you have a concept in mind, a question, or a collaboration opportunity, feel free to reach out. I’ll review your message carefully and respond promptly to discuss how we can create work that’s both meaningful and impactful.
        </span> */}
      </div>

      <div className="container px-[4%] lg:px-[10%] mx-auto">
        <ContactBento />
        <Divider />
      </div>

      <div className="flex flex-col gap-6 items-start container mx-auto px-[4%] lg:px-[10%] my-12 md:mt-18 lg:my-24 mb-9">
        <h2 className="text-3xl tracking-tight font-semibold text-foreground md:text-4xl lg:text-7xl">
          Send Me A <span className="text-primary">Word</span>
        </h2>
        <div className="h-1 w-40 bg-primary rounded-full text-xl" />
        <span className="text-muted-foreground">
          Whether you have a concept in mind, a question, or a collaboration opportunity, feel free to reach out. I’ll review your message carefully and respond promptly to discuss how we can create work that’s both meaningful and impactful.
        </span>
      </div>

      <div className="container px-[4%] lg:px-[10%] mb-18 md:mb-24 mx-auto">
        <div className="w-full bg-accent/5 mx-auto md:w-4/5 lg:w-1/2 col-span-12 md:col-span-5">
          <ContactForm />
        </div>
      </div>
    </>
  );
}
