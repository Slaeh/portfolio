import { Portfolio } from "./Portfolio";
import { Footer } from "./components/ui/Footer/Footer";

function App() {
  return (
    <div style={{ minHeight: "100vh", width: "100%" }}>
      <main>
        <Portfolio />
      </main>
      <Footer />
    </div>
  );
}

export default App;
