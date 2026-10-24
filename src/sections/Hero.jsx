
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        flex
        min-h-screen
        items-center
        justify-center
        overflow-hidden
        px-5
        pb-28
        pt-20
        isolate
      "
    >

      <div className="relative z-10 mx-auto max-w-5xl text-center">

        <p
          className="
            mb-4
            text-base
            font-medium
            tracking-wide
            text-neutral-500
            dark:text-neutral-400
            sm:text-lg
          "
        >
          Hello, I'm
        </p>

        <h1
          className="
            text-5xl
            font-semibold
            tracking-[-0.04em]
            text-neutral-900
            dark:text-white
            sm:text-6xl
            md:text-7xl
            lg:text-8xl
          "
        >
          S. Kaleem Aqthar
        </h1>

        <h2
          className="
            mt-5
            text-xl
            font-medium
            text-neutral-700
            dark:text-neutral-300
            sm:text-2xl
            md:text-3xl
          "
        >
          Python Full Stack Developer & AI Engineer
        </h2>

        <p
          className="
            mx-auto
            mt-6
            max-w-2xl
            text-[15px]
            font-normal
            leading-7
            text-neutral-600
            dark:text-neutral-400
            sm:text-base
            md:text-lg
            md:leading-8
          "
        >
          I build modern web applications and AI-powered solutions using React, Python, Flask, MySQL, and REST APIs. With expertise in Generative AI, API integration, prompt engineering, LLMs, and Retrieval-Augmented Generation (RAG), I create scalable applications that combine clean interfaces, reliable backend systems, and intelligent, context-aware experiences.
        </p>

        <div
          className="
            mt-9
            flex
            flex-wrap
            items-center
            justify-center
            gap-3
          "
        >
          <a
            href="#projects"
            className="
              rounded-full
              bg-neutral-900
              px-7
              py-3
              text-sm
              font-semibold
              text-white
              transition
              duration-300
              hover:scale-[1.03]
              hover:bg-neutral-800
              dark:bg-white
              dark:text-black
              dark:hover:bg-neutral-200
              sm:text-base
            "
          >
            View Projects
          </a>

          <a
            href="/Kaleem_Aqthar_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="
              rounded-full
              border
              border-neutral-300/80
              bg-black/[0.03]
              px-7
              py-3
              text-sm
              font-semibold
              text-neutral-800
              transition
              duration-300
              hover:border-neutral-400
              hover:bg-black/[0.06]
              dark:border-white/15
              dark:bg-white/[0.03]
              dark:text-white
              dark:hover:border-white/30
              dark:hover:bg-white/[0.07]
              sm:text-base
            "
          >
            View Resume
          </a>
        </div>

        <div
          className="
            mt-7
            flex
            items-center
            justify-center
            gap-3
          "
        >
          <a
            href="https://github.com/KaleemAqthar"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              border
              border-neutral-300/80
              bg-black/[0.02]
              text-neutral-600
              transition
              duration-300
              hover:-translate-y-0.5
              hover:border-neutral-400
              hover:bg-black/[0.05]
              hover:text-neutral-900
              dark:border-white/10
              dark:bg-white/[0.02]
              dark:text-neutral-400
              dark:hover:border-white/25
              dark:hover:bg-white/[0.05]
              dark:hover:text-white
            "
          >
            <FaGithub size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/kaleem-aqthar-0230562b0/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              border
              border-neutral-300/80
              bg-black/[0.02]
              text-neutral-600
              transition
              duration-300
              hover:-translate-y-0.5
              hover:border-neutral-400
              hover:bg-black/[0.05]
              hover:text-neutral-900
              dark:border-white/10
              dark:bg-white/[0.02]
              dark:text-neutral-400
              dark:hover:border-white/25
              dark:hover:bg-white/[0.05]
              dark:hover:text-white
            "
          >
            <FaLinkedin size={19} />
          </a>
        </div>

        {/* Scroll Down Navigation Indicator */}
        <div className="mt-10 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll down to About section"
            onClick={(e) => {
              e.preventDefault();
              const aboutSection = document.getElementById("about");
              if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="
              group
              flex
              flex-col
              items-center
              gap-2
              text-neutral-400
              transition-all
              duration-300
              hover:text-neutral-900
              dark:text-neutral-500
              dark:hover:text-white
            "
          >
            {/* <span className="text-[11px] font-medium tracking-[0.2em] uppercase opacity-75 transition-opacity group-hover:opacity-100">
              Scroll Down
            </span>
            <div
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                border
                border-neutral-300/80
                bg-black/[0.02]
                shadow-sm
                transition-all
                duration-300
                group-hover:border-neutral-400
                group-hover:bg-black/[0.05]
                group-hover:translate-y-1
                dark:border-white/10
                dark:bg-white/[0.02]
                dark:group-hover:border-white/25
                dark:group-hover:bg-white/[0.05]
              "
            >
              <ArrowDown size={17} className="animate-bounce" />
            </div> */}
          </a>
        </div>

      </div>
    </section>
  );
}