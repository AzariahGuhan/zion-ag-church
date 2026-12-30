import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import { featured, getLatestVideos, type Video } from "@/lib/videos";

export const metadata: Metadata = { title: "Sermons | Zion AG Church" };

function Grid({ title, videos }: { title: string; videos: Video[] }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h2 style={{ fontSize: "2rem" }}>{title}</h2>
      <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v) => (
          <a
            key={v.id}
            href={`https://www.youtube.com/watch?v=${v.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <div className="overflow-hidden rounded-2xl border border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 line-clamp-2 text-white/85">{v.title}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

export default async function SermonsPage() {
  const latest = await getLatestVideos();
  // Show the featured list if YouTube cannot be reached
  const videos = latest.length ? latest : featured;

  return (
    <main className="min-h-screen text-white">
      <Navbar />
      <header className="px-6 pb-4 pt-36 text-center">
        <h1 style={{ fontSize: "clamp(2.8rem, 8vw, 5.5rem)" }}>
          Sermons <span className="accent">& Services</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-white/65">
          Watch recent messages from Zion AG Church.
        </p>
      </header>
      <Grid title={latest.length ? "Latest" : "Featured"} videos={videos} />
      <Contact />
    </main>
  );
}
