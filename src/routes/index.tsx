import { createFileRoute } from "@tanstack/react-router";
import dateHtml from "../date-page.html?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Will you go on a date with me? 💕" },
      { name: "description", content: "A cute, playful date request interactive experience." },
      { property: "og:title", content: "Will you go on a date with me? 💕" },
      { property: "og:description", content: "A cute, playful date request interactive experience." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      title="Date"
      srcDoc={dateHtml}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        border: 0,
      }}
    />
  );
}
