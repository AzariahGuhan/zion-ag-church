import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import { Image as ImageIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Zion AG Church",
  description:
    "The story, vision and senior pastor of Zion AG Church, Kamarajapuram, Chennai.",
};

/* Edit the church's text here.
   To add a photo, put it in /public/about/history/ and write its path in
   "image", e.g. "/about/history/beginning.jpg". */

const stats = [
  { value: "1992", label: "Year founded" },
  { value: "25 Dec", label: "Our first day" },
  { value: "8", label: "Believers at the beginning" },
];

const historyIntro =
  "The story of Zion Assembly of God Church is a testimony of God's faithfulness, His divine calling, and one man's unwavering commitment to the Kingdom of God.";

type Milestone = {
  year: string;
  title: string;
  text: string;
  image?: string;
  caption?: string;
};

const milestones: Milestone[] = [
  {
    year: "1990 – 1991",
    title: "Preparing for the Call",
    text: "Rev. Sudhakaran Samuel studied theology at AG Bible College and obtained his Bachelor of Theology. He served under the guidance of Rev. I. Christudas, Senior Pastor of Hope Assemblies of God Church, Chennai.",
    image: "",
  },
  {
    year: "25 December 1992",
    title: "A Humble Beginning",
    text: "Zion Assembly of God Church began with just eight believers gathering in a small hut at Kamarajapuram. What defined that day was not the size of the gathering or its resources, but the greatness of the God they believed in and the vision they carried.",
    image: "",
  },
  {
    year: "Through the Years",
    title: "A Growing Family",
    text: "Through prayer, perseverance, faith and the grace of God, eight believers became a growing spiritual family, united to know Christ, grow in His Word and make Him known to the world.",
    image: "",
  },
  {
    year: "Today",
    title: "Zion AG Church Today",
    text: "We are a Christ-centred, Bible-believing and Spirit-filled congregation, blessed with dedicated pastors, anointed worship leaders, committed ministry teams and passionate believers who serve God together.",
    image: "",
  },
];

const vision = {
  statement: "Jesus for Every Soul",
  intro:
    "More than a slogan, this is the heartbeat of our church, the foundation of our ministry and the driving force behind everything we do. Our heart is to see:",
  points: [
    { title: "Souls Saved", text: "Leading people to the saving knowledge of Jesus Christ." },
    { title: "Lives Transformed", text: "Helping individuals experience healing, restoration and a renewed purpose through God's Word." },
    { title: "Families Strengthened", text: "Building Christ-centred families rooted in prayer, love and biblical values." },
    { title: "Believers Equipped", text: "Nurturing and raising disciples who are grounded in Scripture and empowered by the Holy Spirit." },
    { title: "Leaders Raised", text: "Identifying, developing and equipping the next generation of spiritual leaders." },
    { title: "The Gospel Proclaimed", text: "Reaching communities and nations with the life-changing message of Jesus Christ." },
  ],
};

const pastor = {
  name: "Rev. B. Sudhakaran Samuel",
  role: "Founder & Senior Pastor",
  photo: "/about/pastor.jpg",
  bio: [
    "Rev. Sudhakaran Samuel accepted the Lord at the age of eight and was baptized at seventeen. From childhood he carried a deep love for God, a passion for His Word and a growing vision to serve His Kingdom.",
    "Gifted in Mathematics, he earned his B.Sc. and M.Sc. in the subject, followed by a B.Ed. As a schoolteacher he remained committed to ministry, seeing teaching as an opportunity to influence young lives for Christ.",
    "He went on to complete his Bachelor of Theology at AG Bible College. In accordance with God's plan, he was ordained as a pastor, began his ministry in Kamarajapuram and founded Zion Assembly of God Church.",
    "His ministry is marked by the preaching of the uncompromised Word of God, the nurturing of believers, the raising of spiritual leaders, and a church where people from every walk of life can experience God's transforming love.",
    "Together with Dr. Ben Samuel, he leads the church in worship, teaching and outreach.",
  ],
};

/* ------------------------------------------------------------------ */

// Line icons for the six vision points, matched by title.
const icons: Record<string, React.ReactNode> = {
  "Souls Saved": (
    <>
      <path d="M24 4v18M18 10h12" />
      <path d="M10 8l5 4M38 8l-5 4M8 18h6M40 18h-6" />
      <circle cx="24" cy="29" r="3.5" />
      <path d="M11 27c1 8 7 10 13 10s12-2 13-10M24 37v8" />
    </>
  ),
  "Lives Transformed": (
    <>
      <path d="M24 15v22M24 15l-4-7M24 15l4-7" />
      <path d="M24 21C20 10 7 7 6 14c-1 8 6 13 18 11" />
      <path d="M24 21C28 10 41 7 42 14c1 8-6 13-18 11" />
      <path d="M24 25c-11 0-16 6-12 12s10 2 12-6c2 8 8 12 12 6s-1-12-12-12" />
    </>
  ),
  "Families Strengthened": (
    <>
      <path d="M5 22L24 6l19 16" />
      <path d="M9 19v23h30V19" />
      <circle cx="18" cy="24" r="3.5" />
      <circle cx="30" cy="24" r="3.5" />
      <circle cx="24" cy="32" r="2.5" />
      <path d="M13 42v-5c0-7 8-8 10-2M35 42v-5c0-7-8-8-10-2M20 42v-2c0-5 8-5 8 0v2" />
    </>
  ),
  "Believers Equipped": (
    <>
      <path d="M24 4c1 6 8 8 8 15a8 8 0 0 1-16 0c0-4 2-6 4-8 0 3 1 4 3 5 2-4 2-8 1-12z" />
      <path d="M24 33c-5-4-12-4-18-2v11c6-2 13-2 18 2 5-4 12-4 18-2V31c-6-2-13-2-18 2zM24 33v11" />
    </>
  ),
  "Leaders Raised": (
    <>
      <path d="M4 44l14-12 6 3 8-8 12 17z" />
      <circle cx="27" cy="11" r="3.5" />
      <path d="M28 18l-4 9M27 19l9-7M27 20l-7 2M26 23l6 4" />
      <path d="M40 2v8M36 6h8" />
    </>
  ),
  "The Gospel Proclaimed": (
    <>
      <path d="M24 6v26M17 14h14" />
      <path d="M24 34c-5-4-12-4-18-2v9c6-2 13-2 18 2 5-4 12-4 18-2v-9c-6-2-13-2-18 2z" />
      <path d="M12 8c-4 5-4 11 0 16M6 4c-6 8-6 16 0 24M36 8c4 5 4 11 0 16M42 4c6 8 6 16 0 24" />
    </>
  ),
};

function VisionIcon({ title }: { title: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-12 w-12"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[title]}
    </svg>
  );
}

const label = "mb-4 text-xs uppercase tracking-[0.5em] text-white/60";
const heading = "font-display text-4xl uppercase sm:text-6xl";

export default function AboutPage() {
  return (
    <main className="bg-black text-white">
      <Navbar />

      {/* Page title */}
      <section className="px-6 pb-16 pt-40 text-center">
        <p className={label}>About Us</p>
        <h1 className={heading}>Zion AG Church</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/70">
          Kamarajapuram, Sembakkam, Tambaram, Chennai
        </p>
        <nav className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
          {[
            ["Our Story", "#history"],
            ["Our Vision", "#vision"],
            ["Our Founder", "#pastor"],
          ].map(([text, href]) => (
            <a
              key={href}
              href={href}
              className="rounded-full border border-white/20 px-5 py-2 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              {text}
            </a>
          ))}
        </nav>
      </section>

      {/* 1. History */}
      <section id="history" className="scroll-mt-24 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className={label}>Where We Come From</p>
            <h2 className={heading}>Our Story</h2>
            <p className="mt-8 text-lg leading-8 text-white/75">{historyIntro}</p>
          </div>

          {stats.length > 0 && (
            <div className="mt-14 grid gap-4 sm:grid-cols-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center"
                >
                  <p className="font-display text-5xl">{s.value}</p>
                  <p className="mt-2 text-xs uppercase tracking-widest text-white/60">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-20 space-y-20">
            {milestones.map((m, i) => (
              <div
                key={m.title}
                className="grid items-center gap-10 md:grid-cols-2"
              >
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  {m.image ? (
                    <figure>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={m.image}
                        alt={m.title}
                        loading="lazy"
                        className="aspect-[4/3] w-full rounded-2xl object-cover"
                      />
                      {m.caption && (
                        <figcaption className="mt-3 text-sm text-white/50">
                          {m.caption}
                        </figcaption>
                      )}
                    </figure>
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/20 bg-white/[0.03] text-white/50">
                      <ImageIcon size={32} strokeWidth={1.5} />
                      <span className="text-sm uppercase tracking-widest">Photo coming soon</span>
                    </div>
                  )}
                </div>

                <div className={i % 2 === 1 ? "md:order-1" : ""}>
                  <p className="text-sm uppercase tracking-widest text-white/50">
                    {m.year}
                  </p>
                  <h3 className="font-display mt-2 text-3xl uppercase sm:text-4xl">
                    {m.title}
                  </h3>
                  <p className="mt-4 text-lg leading-8 text-white/75">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Vision */}
      <section id="vision" className="scroll-mt-24 bg-neutral-950 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className={label}>Where We Are Going</p>
            <h2 className={heading}>Our Vision</h2>
            <p className="font-display mt-8 text-4xl uppercase sm:text-5xl">{vision.statement}</p>
            <p className="mt-6 text-lg leading-8 text-white/75">{vision.intro}</p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {vision.points.map((p, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center"
              >
                <span className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white">
                  <VisionIcon title={p.title} />
                </span>
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 leading-7 text-white/70">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Senior Pastor */}
      <section id="pastor" className="scroll-mt-24 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className={label}>{pastor.role}</p>
            <h2 className={heading}>{pastor.name}</h2>
          </div>

          <div className="mt-14 grid items-start gap-10 md:grid-cols-[320px_1fr] md:gap-14">
            <div className="mx-auto w-full max-w-xs md:max-w-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={pastor.photo}
                alt={pastor.name}
                className="aspect-[4/5] w-full rounded-2xl border border-white/10 object-cover object-top"
              />
              <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
                {[
                  ["Founded the church", "25 December 1992"],
                  ["Theology", "B.Th., AG Bible College"],
                  ["Education", "B.Sc., M.Sc., B.Ed."],
                ].map(([term, detail]) => (
                  <div key={term} className="py-4">
                    <dt className="text-xs uppercase tracking-widest text-white/50">
                      {term}
                    </dt>
                    <dd className="mt-1 text-white/90">{detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-5 text-base leading-8 text-white/75 sm:text-lg">
              {pastor.bio.map((para, i) => (
                <p key={i} className={i === 0 ? "text-xl leading-9 text-white sm:text-2xl sm:leading-10" : ""}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Services />
    </main>
  );
}