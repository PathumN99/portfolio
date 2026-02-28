import underConstruction from "@/resources/images/under_construction.svg?url";

export function UnderConstruction() {
  return (
    <section className="container flex flex-col items-center justify-center min-h-[60vh] px-6 py-16">
      <img
        src={underConstruction}
        alt="Page under construction"
        className="max-w-full h-auto max-h-[50vh] w-auto object-contain"
      />
      <p className="mt-8 text-lg text-muted-foreground text-center">
        This page is under construction. Check back soon!
      </p>
    </section>
  );
}
