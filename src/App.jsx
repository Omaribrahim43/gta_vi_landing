import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  return (
    <main>
      <div>
        <h1 className="text-3xl">Welcome to the world of GTA and GSPA</h1>
      </div>
    </main>
  );
};

export default App;
