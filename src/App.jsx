import { Hero, CustomerReviews ,Footer ,PopularProducts, Services ,SpecialOffer ,Subscribe , SuperQuality } from './sections'
import { Nav } from './components'

const App = () => {
  return (
    <main className="relative">
      <Nav />

      <section className="xl:padding-l wide:padding-r padding-b">
        <Hero />
      </section>

      <section className="padding">
        <PopularProducts />
      </section>

      <section className="padding">
        <SuperQuality />
      </section>

      <section className="padding-x py-10">
        <Services />
      </section>

      <section className="padding-x py-10">
        <SpecialOffer />
      </section>

      <section className="bg-pale-blue padding">
        <CustomerReviews />
      </section>

      <section className="padding-x">
        <Subscribe />
      </section>

      <footer className="bg-black/85 padding-x padding-t pb-8">
        <Footer />
      </footer>
    </main>
  );
};

export default App
