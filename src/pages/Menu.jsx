import MenuTabs from "../components/MenuTabs";
import cuisines from "../data/cuisines";
import drinks from "../data/drinks";
import specials from "../data/specials";

export default function Menu() {
  return (
    <section className="bb-wrap py-12">
   <h2 className="bb-h1 text-center mb-10">Our Menu</h2>
   <MenuTabs cuisines={cuisines} drinks={drinks} specials={specials} />
  </section>
  );
}
