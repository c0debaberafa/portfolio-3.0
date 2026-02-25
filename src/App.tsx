import Navigation from "./components/Navigation";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="flex flex-col min-h-screen pb-8 bg-black text-white">
      <Navigation />
      <Hero />
    </div>
  );
}

export default App;
