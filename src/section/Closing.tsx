import Container from "../components/Container";

export default function Closing() {
  return (
    <Container>
      <section id="closing" className="py-24 scroll-mt-24">
        <div className="rounded-4xl bg-orange-50 p-8 md:p-12">
          <p className="mb-4 text-sm font-medium text-orange-500">
            Closing Thoughts
          </p>

          <h2 className="max-w-3xl text-3xl font-semibold leading-tight md:text-4xl">
            I'd love the chance to replace
            assumptions with conversations.
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">
            I don't know the challenges your team faces every day.
          </p>

          <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-600">
            These are simply the questions that came to mind while
            learning about the business.
          </p>

          <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-600">
            I'd love the opportunity to learn more,
            understand the real problems,
            and contribute wherever I can.
          </p>

       
        </div>
      </section>
    </Container>
  );
}