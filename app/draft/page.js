import { readFileSync } from "fs";
import path from "path";
import StampDraft from "../../components/StampDraft";

export const metadata = {
  title: "Stamp draft",
};

export default function DraftPage() {
  const svg = readFileSync(path.join(process.cwd(), "app/fonts/hello-world-stamped.svg"), "utf8");
  return <StampDraft svg={svg} />;
}
