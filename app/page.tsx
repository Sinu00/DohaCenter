import { Nav } from '@/components/Nav';
import { EasterEgg } from '@/components/EasterEgg';
import { Hero } from '@/components/sections/Hero';
import { Story } from '@/components/sections/Story';
import { Founders } from '@/components/sections/Founders';
import { Categories } from '@/components/sections/Categories';
import { Branches } from '@/components/sections/Branches';
import { Stats } from '@/components/sections/Stats';
import { Social } from '@/components/sections/Social';
import { Signature } from '@/components/sections/Signature';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <>
      <span id="top" />
      <Nav />
      <main>
        <Hero />
        <Story />
        <Founders />
        <Categories />
        <Branches />
        <Stats />
        <Social />
        <Signature />
      </main>
      <Footer />
      <EasterEgg />
    </>
  );
}
