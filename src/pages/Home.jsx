import { useCallback, useEffect, useState } from "react";
import { useData } from "../context/DataContext";
import useMinDelay from "../hooks/useMinDelay";
import Loader from "../components/common/Loader";
import CursorGlow from "../components/common/CursorGlow";
import Navbar from "../components/home/Navbar";
import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import TechStack from "../components/home/TechStack";
import Projects from "../components/home/Projects";
import Experience from "../components/home/Experience";
import OpenSource from "../components/home/OpenSource";
import Testimonials from "../components/home/Testimonials";
import Writing from "../components/home/Writing";
import Contact from "../components/home/Contact";
import Footer from "../components/home/Footer";

export default function Home() {
  const { data, status } = useData();

  // Ma'lumot allaqachon yuklangan bo'lsa (masalan, admin'dan qaytganda) loader ko'rsatilmaydi
  const [revealed, setRevealed] = useState(status !== "loading");
  const [loaderDone, setLoaderDone] = useState(status !== "loading");

  // Loader "ready" bo'lishi: Firebase javob berdi (yoki xato) va kamida 1.3s o'tdi
  const minPassed = useMinDelay(1300);
  const ready = status !== "loading" && minPassed;

  const onReveal = useCallback(() => setRevealed(true), []);
  const onFinish = useCallback(() => setLoaderDone(true), []);

  // Loader paytida scroll yopiq
  useEffect(() => {
    document.body.style.overflow = loaderDone ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [loaderDone]);

  return (
    <>
      {!loaderDone && <Loader ready={ready} onReveal={onReveal} onFinish={onFinish} />}

      {revealed && (
        <div className="relative min-h-screen overflow-x-hidden">
          <CursorGlow />
          <Navbar profile={data.profile} />
          <Hero profile={data.profile} skills={data.skills} />
          <Stats stats={data.stats} />

          <main className="relative z-10 mx-auto max-w-6xl space-y-28 px-6 py-24">
            <TechStack skills={data.skills} />
            <Projects projects={data.projects} />
            <Experience experience={data.experience} />
            <OpenSource activity={data.activity} githubUser={data.profile.githubUser} />
            <Testimonials testimonials={data.testimonials} />
            <Writing posts={data.posts} />
            <Contact email={data.profile.email} />
          </main>

          <Footer profile={data.profile} />
        </div>
      )}
    </>
  );
}
