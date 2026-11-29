const name = "S. Kaleem Aqthar";

export const pages = {
  "/": {
    title: `${name} | Python Full Stack Developer & AI Engineer`,
    description: "Portfolio of S. Kaleem Aqthar, a Python full stack developer and AI engineer. Explore React and Flask web apps, generative AI projects, and certifications.",
  },
  "/explore": {
    title: `Projects & Certifications | ${name}`,
    description: "Explore Kaleem Aqthar’s full stack and AI projects, including Shopii and the AI Resume Screener & Career Advisor, plus verified certifications.",
  },
  "/contact-me": {
    title: `Contact | ${name}`,
    description: "Contact Kaleem Aqthar about Python full stack development, generative AI projects, and professional opportunities.",
    noindex: true,
  },
  "/book-call": {
    title: `Book a Call | ${name}`,
    description: "Arrange a call with Kaleem Aqthar to discuss a project, collaboration, or job opportunity.",
    noindex: true,
  },
};

export function getPage(pathname) {
  const route = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  return Object.hasOwn(pages, route)
    ? pages[route]
    : { title: `Page Not Found | ${name}`, description: "This portfolio page could not be found.", noindex: true };
}
