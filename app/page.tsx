import fs from "node:fs";
import path from "node:path";
import Interactions from "../components/Interactions";

// Each section lives in /content as plain HTML. Edit those files to change the text.
const SECTIONS = ["header", "hero", "story", "projects", "skills", "experience", "contact_and_extras"];

function read(name: string) {
  return fs.readFileSync(path.join(process.cwd(), "content", `${name}.html`), "utf8");
}

export default function Page() {
  const html = SECTIONS.map(read).join("\n");
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <Interactions />
    </>
  );
}
