import { readFileSync } from "node:fs";
import { join } from "node:path";
import Script from "next/script";
type PageName = "index" | "founders" | "partners" | "advisers" | "clients";
export function LegacyPage({ name }: { name: PageName }) {
  const html = readFileSync(join(process.cwd(), "content", `${name}.html`), "utf8");
  const css = readFileSync(join(process.cwd(), "content", `${name}.css`), "utf8");
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />
      <Script src={`/current-${name}.js`} strategy="afterInteractive" />
    </>
  );
}
