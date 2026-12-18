import { About } from './About';
import { Access } from './Access';
import { ConsultationStep } from './ConsultationStep';
import { Hero } from './Hero';
import { Services } from './Services';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <ConsultationStep />
      <Access />
    </>
  );
}
