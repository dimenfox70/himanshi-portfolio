import { SectionLabel } from "../SectionLabel";
import { Reveal } from "../Reveal";
import ekliJaipur from "@/assets/case-study/Women-Faishon Brands/ekli-jaipur-Home.png";
import lunarDayDreamz from "@/assets/case-study/Women-Faishon Brands/Lunar-day dreamz- Home.png";

type OngoingItem = { img: string; name: string; industry: string };

const items: OngoingItem[] = [
  { img: ekliJaipur, name: "Ekli Jaipur", industry: "Women's Fashion" },
  { img: lunarDayDreamz, name: "Lunar Day Dreamz", industry: "Women's Fashion" },
];

export function OngoingWork() {
  return (
    <section className="relative py-24 border-t border-border/60">
      <div className="container-x mx-auto max-w-[1600px]">
        <Reveal>
          <SectionLabel index="04 /" label="Currently building" />
          <h2 className="mt-6 max-w-3xl font-display text-balance text-3xl leading-tight sm:text-4xl md:text-5xl">
            More stores in the
            <span className="italic text-gradient-gold"> works.</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {items.map((item, i) => (
            <Reveal key={item.name} delay={i * 80}>
              <article className="group glass relative overflow-hidden rounded-3xl border-hairline transition-all duration-500 hover:border-accent/30 hover:shadow-[var(--shadow-glow)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/15 to-transparent opacity-85" />
                  <span className="absolute left-4 top-4 rounded-full bg-background/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/80 backdrop-blur ring-1 ring-foreground/10">
                    {item.industry}
                  </span>
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-accent ring-1 ring-accent/25 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent animate-blink" />
                    In Progress
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-2xl leading-tight md:text-3xl">{item.name}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
