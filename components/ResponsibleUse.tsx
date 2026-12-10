import { Reveal } from "./Reveal";

export function ResponsibleUse() {
  return (
    <section className="border-t border-line py-14 sm:py-16" aria-labelledby="responsible-use">
      <Reveal className="wrap grid gap-4 md:grid-cols-[4fr_8fr] md:gap-20">
        <h2 id="responsible-use" className="eyebrow">
          Responsible Use
        </h2>
        <p className="max-w-3xl text-pretty text-[15px] leading-7 text-mute">
          Vidspry is intended for content you own, have permission to download, or are otherwise legally authorized to use. You remain responsible for following copyright law and the terms of the source platform.
        </p>
      </Reveal>
    </section>
  );
}
