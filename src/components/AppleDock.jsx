import {
  FolderKanban,
  Home,
  Mail,
  User,
  Wrench,
  Sun,
  Moon,
} from "lucide-react";
import { BriefcaseBusiness } from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import {
  Dock,
  DockIcon,
  DockItem,
  DockLabel,
} from "./ui/dock";
import { useTheme } from "./theme-provider";

const navigation = [
  {
    title: "Home",
    icon: Home,
    href: "#home",
  },

  {
    title: "About",
    icon: User,
    href: "#about",
  },

  {
    title: "Skills",
    icon: Wrench,
    href: "#skills",
  },

  {
    title: "Experience",
    icon: BriefcaseBusiness,
    href: "#experience",
  },

  {
    title: "Projects",
    icon: FolderKanban,
    href: "#projects",
  },

  {
    title: "GitHub",
    icon: FaGithub,
    href: "https://github.com/KaleemAqthar?tab=repositories",
  },

  {
    title: "LinkedIn",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/kaleem-aqthar-0230562b0/",
  },

  {
    title: "Contact",
    icon: Mail,
    href: "#contact",
  },
];

export default function AppleDock() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <div
      className="fixed z-[100]"
      style={{
        left: "50%",
        bottom: "16px",
        transform: "translateX(-50%)",
        width: "max-content",
        maxWidth: "calc(100vw - 24px)",
      }}
    >
      <Dock
        panelHeight={55}
        magnification={50}
        distance={115}
        className="portfolio-dock"
      >
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <DockItem
              key={item.title}
              className="portfolio-dock-item"
            >
              <DockLabel
                className="
                  !-top-10
                  !rounded-lg
                  !border-neutral-200/80
                  !bg-white
                  !px-3
                  !py-2
                  !font-[Poppins]
                  !text-[11px]
                  !font-medium
                  !text-neutral-800
                  !shadow-[0_8px_25px_rgba(0,0,0,0.12)]
                  !backdrop-blur-md
                  dark:!border-white/10
                  dark:!bg-[#181818]
                  dark:!text-neutral-200
                  dark:!shadow-[0_8px_25px_rgba(0,0,0,0.45)]
                "
              >
                {item.title}
              </DockLabel>

              <DockIcon className="portfolio-dock-icon">
                <a
                  href={item.href}
                  target={
                    item.href.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={item.title}
                >
                  <Icon />
                </a>
              </DockIcon>
            </DockItem>
          );
        })}

        <DockItem
          key="theme-toggle"
          className="portfolio-dock-item"
        >
          <DockLabel
            className="
              !-top-10
              !rounded-lg
              !border-neutral-200/80
              !bg-white
              !px-3
              !py-2
              !font-[Poppins]
              !text-[11px]
              !font-medium
              !text-neutral-800
              !shadow-[0_8px_25px_rgba(0,0,0,0.12)]
              !backdrop-blur-md
              dark:!border-white/10
              dark:!bg-[#181818]
              dark:!text-neutral-200
              dark:!shadow-[0_8px_25px_rgba(0,0,0,0.45)]
            "
          >
            {isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          </DockLabel>

          <DockIcon className="portfolio-dock-icon">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="flex h-full w-full cursor-pointer items-center justify-center focus-visible:outline-none"
            >
              {isDark ? (
                <Sun className="h-5 w-5 text-amber-400 transition-transform duration-300 hover:rotate-45" />
              ) : (
                <Moon className="h-5 w-5 text-slate-700 transition-transform duration-300 hover:-rotate-12" />
              )}
            </button>
          </DockIcon>
        </DockItem>
      </Dock>
    </div>
  );
}