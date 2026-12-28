import Link from "next/link";
import { Outfit } from "next/font/google";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const outfit = Outfit({ subsets: ["latin"] });

const facts = [
  { value: "1992", label: "Since 25 December" },
  { value: "8", label: "First believers" },
  { value: "1", label: "Vision: every soul" },
];

export default function Welcome() {
  return (
    <section
      id="welcome"
      className={`${outfit.className} px-6 py-28 text-white sm:py-36`}
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex items-center gap-4 text-sm text-white/60">
            <span className="h-px w-12 bg-emerald-300/60" />
            Jesus for Every Soul
          </div>

          {/* Inline styles override the site-wide Bebas heading style */}
          <h2
            className="mt-8"
            style={{
              fontFamily: outfit.style.fontFamily,
              fontSize: "clamp(2.8rem, 9vw, 7.5rem)",
              textTransform: "none",
              letterSpacing: "-0.045em",
              lineHeight: 1,
            }}
          >
            <span className="block font-extralight text-white/80">Welcome to</span>
            <span className="block uppercase bg-gradient-to-r from-white via-emerald-100 to-emerald-400 bg-clip-text pb-2 font-extrabold text-transparent">
              Zion AG Church
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 border-t border-white/10 pt-12 md:grid-cols-[1.3fr_1fr] md:gap-20">
          <Reveal>
            <p className="text-2xl font-light leading-relaxed text-white/90 sm:text-3xl">
              Whether you are visiting for the first time or looking for a place
              to belong, you are welcome here.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="text-lg font-light leading-8 text-white/65">
              Pastored by Rev. Sudhakaran Samuel, we are a Christ-centred,
              Bible-believing and Spirit-filled church. Come, worship with us,
              grow in God&apos;s Word and discover His purpose for your life.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-3 text-sm text-white hover:bg-white/10"
            >
              Our Story <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.1}>
              <div className="border-l border-white/15 pl-4 sm:pl-6">
                <p className="text-4xl font-extralight sm:text-6xl">{f.value}</p>
                <p className="mt-2 text-sm text-white/50">{f.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
