import CardsContainer from "./components/cardsContainer";
import Hero from "./components/hero";

const App = () => {
  return (
    <main className="font-Poppins flex justify-center ">
      <section className="w-[296px] my-20 xl:w-[1100px] ">
        <Hero />
        <CardsContainer />
      </section>
    </main>
  );
};
export default App;
