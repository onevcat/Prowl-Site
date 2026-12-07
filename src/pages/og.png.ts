import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import fs from "node:fs";
import path from "node:path";
import type { APIRoute } from "astro";

// The social card: the hero's eyes (a still captured from the page) and its two lines.
export const GET: APIRoute = async () => {
  const gloock = fs.readFileSync(
    path.resolve("node_modules/@fontsource/gloock/files/gloock-latin-400-normal.woff"),
  );
  const eyes = fs.readFileSync(path.resolve("public/images/og-eyes.jpg"));
  const background = `data:image/jpeg;base64,${eyes.toString("base64")}`;

  const line = (text: string, color: string) => ({
    type: "div",
    props: {
      style: { fontSize: "78px", lineHeight: 1, letterSpacing: "-2px", color },
      children: text,
    },
  });

  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingBottom: "96px",
          backgroundImage: `url(${background})`,
          backgroundSize: "1200px 630px",
          fontFamily: "Gloock",
        },
        children: [
          line("Ten agents in the dark.", "#e8f2ee"),
          line("One cat sees them all.", "#7ef2cf"),
          {
            type: "div",
            props: {
              style: { marginTop: "34px", fontSize: "26px", color: "#a6bbb5" },
              children: "Prowl · prowl.cat",
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Gloock", data: gloock, weight: 400, style: "normal" }],
    },
  );

  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  return new Response(png, { headers: { "Content-Type": "image/png" } });
};
