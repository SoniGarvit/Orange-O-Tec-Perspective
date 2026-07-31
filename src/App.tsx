import SideBar from "./components/SideBar";
import MobileNav from "./components/MobileNav";

import Hero from "./section/Hero";
import Questions from "./section/Questions";
import Thinking from "./section/Thinking";
import Approach from "./section/Approach";
import Experience from "./section/Experience";
import Closing from "./section/Closing";

function App() {
  return (
    <>
      <MobileNav />

      <div className="flex">
        <SideBar />

        <div className="flex-1">
          <Hero />
          <Questions />
          <Thinking />
          <Approach />
          <Experience />
          <Closing />
        </div>
      </div>
    </>
  );
}

export default App;