import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { ThemeProvider } from "./components/theme-provider";
import App from "./App";

export function render(pathname) {
  return renderToString(
    <ThemeProvider defaultTheme="dark">
      <StaticRouter location={pathname}>
        <App />
      </StaticRouter>
    </ThemeProvider>,
  );
}
