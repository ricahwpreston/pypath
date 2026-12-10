import { useEffect, useId, useState } from "react";
import { useProgress } from "../progress/ProgressContext.jsx";

// Diagram colors that match the site's theme.
const DARK = {
  fontSize: "16px",
  background: "#172534",
  primaryColor: "#111C27",
  primaryBorderColor: "#5FD397",
  primaryTextColor: "#EAF1F7",
  secondaryColor: "#16302A",
  tertiaryColor: "#172534",
  lineColor: "#9FB3C6",
  textColor: "#EAF1F7",
  edgeLabelBackground: "#172534",
};
const LIGHT = {
  fontSize: "16px",
  background: "#FFFFFF",
  primaryColor: "#F6F9FC",
  primaryBorderColor: "#1E8F5A",
  primaryTextColor: "#10202F",
  secondaryColor: "#E3F5EC",
  tertiaryColor: "#FFFFFF",
  lineColor: "#4F6478",
  textColor: "#10202F",
  edgeLabelBackground: "#FFFFFF",
};

// Turns a diagram written as text (```mermaid) into a picture.
export default function Mermaid({ chart }) {
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const { progress } = useProgress();
  const theme = progress.settings.theme;
  const [svg, setSvg] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    // Mermaid is big, so it's downloaded only when a page has a diagram.
    import("mermaid")
      .then(({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          theme: "base",
          fontFamily: "Nunito, sans-serif",
          flowchart: {
            useMaxWidth: false,
            htmlLabels: true,
            wrappingWidth: 280,
            nodeSpacing: 36,
            rankSpacing: 48,
            padding: 14,
          },
          themeVariables: theme === "light" ? LIGHT : DARK,
        });
        return mermaid.render(id, chart);
      })
      .then(({ svg: out }) => {
        if (!cancelled) setSvg(out);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [chart, id, theme]);

  if (failed)
    return (
      <pre className="code-output-error">{`This diagram couldn't be drawn:\n${chart}`}</pre>
    );
  return (
    <div
      className="mermaid-diagram"
      role="img"
      aria-label="Diagram"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
