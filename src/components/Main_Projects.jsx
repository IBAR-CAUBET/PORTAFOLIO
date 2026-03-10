import CarruselCalculator from "./CarruselCalculator";
import CarruselFinTrack from "./CarruselFinTrack";
import CarruselTrading from "./CarruselTrading";
import SlidesOriginDev from "./SlidesOriginDev";

const Main_Projects = () => {
  return (
    <>
      <main>
        <div className="grid grid-cols-2 grid-rows-1 min-h-screen">
          <CarruselTrading />
          <CarruselCalculator />
          <CarruselFinTrack />
          <SlidesOriginDev />
        </div>
      </main>
    </>
  );
};

export default Main_Projects;
