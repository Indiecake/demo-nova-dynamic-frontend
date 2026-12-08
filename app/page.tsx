import { PageBuilder } from "@/components/PageBuilder";
import data from "@/data/data.json";

export default function Home() {
  return <PageBuilder blocks={data} />;
}
