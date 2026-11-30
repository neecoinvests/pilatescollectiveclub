import Content, { metadata as contentMetadata } from "./content";

export const metadata = contentMetadata;

export default function Page() {
  return <Content showPartner />;
}
