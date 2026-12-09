import { readFileSync } from "fs";
import path from "path";
import { digitsEmbossMarkup, numberEmbossMarkup } from "../../components/numberMark";
import StampDraft from "../../components/StampDraft";

export const metadata = {
  title: "Stamp draft",
};

export default function DraftPage() {
  const svg = readFileSync(path.join(process.cwd(), "app/fonts/hello-world-stamped.svg"), "utf8");
  return (
    <>
      <section className="page number-preview" aria-label="Embossed digits">
        <div dangerouslySetInnerHTML={{ __html: digitsEmbossMarkup() }} />
        <div dangerouslySetInnerHTML={{ __html: numberEmbossMarkup("2026", { id: "sample-number" }) }} />
      </section>
      <StampDraft svg={svg} />
    </>
  );
}
