import React, { lazy, Suspense } from "react";
import Layout from "../layout/layout";
import ThemeSwitch from "../components/theme-switch";
import { useTheme } from "../context/theme-context";
import { ScrollProgress } from "../components/ScrollProgress";
import Divider from "../components/Divider";
import ProjectSlider from "../components/ProjectSlider";

const LazyBannerQuote = lazy(() => import("../components/BannerQuote"));
const LazySiteBarRight = lazy(() => import("../components/SideBarRight"));
const LazySiteBarLeft = lazy(() => import("../components/SiteBarLeft"));
const LazyTechStack = lazy(() => import("../components/TechStack"));
const LazyAboutMe = lazy(() => import("../components/AboutMe"));
const LazyContact = lazy(() => import("../components/Contact"));
const LazyHeaderIntro = lazy(() => import("../components/HeaderIntro"));
const LazyRadialGradient = lazy(() => import("../components/RadialGradient"));

const Home: React.FC = () => {
  const { theme } = useTheme();

  return (
    <>
      <Layout>
        <ThemeSwitch />
        <header className="h-screen">
          <ScrollProgress
            position={"left"}
            color={"orange"}
            height={10}
            smoothness={true}
          />
          <Suspense fallback={<div>Loading...</div>}>
            <LazySiteBarLeft />
            <LazyHeaderIntro />
            <LazySiteBarRight />
          </Suspense>
        </header>
        <main className="relative">
          <Suspense fallback={<div>Loading...</div>}>
            <LazyBannerQuote
              style={"withBG"}
              quoteIndex={0}
              containerType="quote"
            />
            <Divider
              thickness="0.25rem"
              direction="outer-right-to-inner-left"
              color="lightblue"
              height="small"
              dividerStyle="solid"
            />

            <LazyTechStack />
            <Divider
              thickness="0.25rem"
              direction="inner-right-to-middle"
              color="lightblue"
              height="middle"
              dividerStyle="solid"
            />

            <LazyBannerQuote
              style={"noBG"}
              quoteIndex={1}
              containerType="statement"
            />
            <Divider
              thickness="0.25rem"
              direction="middle"
              color="lightblue"
              height="extraLarge"
              dividerStyle="solid"
            />
            <ProjectSlider />
            <div className="relative -mb-24 pb-32 -mt-10">
              <LazyRadialGradient
                opacity={theme === "light" ? "opacity-30" : "opacity-30"}
                scale="scale-y-100"
                position="-top-24"
              />
              <Divider
                thickness="0.25rem"
                direction="middle-to-inner-left"
                color="lightblue"
                height="middle"
                dividerStyle="solid"
              />

              <LazyAboutMe />
              <Divider
                thickness="0.25rem"
                direction="inner-left-to-middle"
                color="lightblue"
                height="middle"
                dividerStyle="solid"
              />

              <section
                id="achievement"
                className="relative flex min-h-[34rem] flex-col items-center px-8 py-24 text-center max-lg:px-6 max-lg:py-16"
              >
                <h2 className="mb-8 text-white">Achievement</h2>
                <ul className="m-0 w-full max-w-[66rem] rounded-[1.6rem] border-2 border-cyan-200/90 bg-darkblue/70 px-10 py-7 text-left shadow-[0_0_2.5rem_rgba(165,243,252,0.65)] max-lg:px-6 max-lg:py-5">
                  <li className="my-3 list-none text-[1.8rem] text-white max-lg:text-[1.5rem]">
                    <span className="mr-3 text-cyan-200">&gt;</span>
                    Solved <strong className="text-cyan-200">800+ Data Structures and Algorithms problems</strong> across LeetCode, Codeforces, and CodeChef.
                  </li>
                  <li className="my-3 list-none text-[1.8rem] text-white max-lg:text-[1.5rem]">
                    <span className="mr-3 text-cyan-200">&gt;</span>
                    Achieved <strong className="text-cyan-200">Knight</strong> rank on LeetCode with a maximum rating of approximately 1710.
                  </li>
                  <li className="my-3 list-none text-[1.8rem] text-white max-lg:text-[1.5rem]">
                    <span className="mr-3 text-cyan-200">&gt;</span>
                    Achieved <strong className="text-cyan-200">Pupil</strong> rank on Codeforces with a maximum rating of approximately 1210.
                  </li>
                  <li className="my-3 list-none text-[1.8rem] text-white max-lg:text-[1.5rem]">
                    <span className="mr-3 text-cyan-200">&gt;</span>
                    Achieved <strong className="text-cyan-200">3-star</strong> rating on CodeChef with a maximum rating of approximately 1620.
                  </li>
                </ul>
              </section>

              <LazyContact />
            </div>
          </Suspense>
        </main>
      </Layout>
    </>
  );
};

export default Home;
