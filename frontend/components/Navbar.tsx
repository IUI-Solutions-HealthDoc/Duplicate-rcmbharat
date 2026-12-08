import { getContent } from "@/lib/content";
import NavbarView from "./NavbarView";

export default async function Navbar() {
  return <NavbarView site={await getContent("site")} />;
}
