const stats = [
  {
    value: "20+",
    label: "Years of Legal Experience",
  },
  {
    value: "1000+",
    label: "Clients Assisted",
  },
  {
    value: "3",
    label: "Jurisdictions Served",
  },
  {
    value: "100%",
    label: "Personalized Representation",
  },
];

export default function TrustBar() {
  return (
    <section className="bg-[#d39a3c]">
      <div className="mx-auto max-w-[1600px] px-6 py-12 lg:px-10">
        <div className="grid gap-10 text-center md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <h2 className="font-serif text-[52px] leading-none text-[#061d34]">
                {stat.value}
              </h2>

              <p className="mt-3 text-[14px] font-semibold uppercase tracking-[0.12em] text-[#061d34]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}