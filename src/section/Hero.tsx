import { motion } from "framer-motion";
import Container from "../components/Container";

export default function Hero() {
  return (
    <Container>
      <section id="hero" className="py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-6 text-sm font-medium text-orange-500">
            Orange O Tec
          </p>

          <h1 className="max-w-3xl text-5xl font-bold leading-tight lg:text-7xl">
            How I Think
            <br />
            About Problems.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">
            When I come across something unfamiliar,
            I try to understand what's really going on,
            ask better questions,
            and then figure out how software might help.
          </p>

          <p className="mt-8 text-sm font-medium text-zinc-500">
            Curious. Honest. Hands-on.
          </p>
        </motion.div>
      </section>
    </Container>
  );
}