import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import StarryBackground from './components/StarryBackground';
import Home from './pages/Home';
import SpaceLearning from './pages/SpaceLearning';
import SpaceGames from './pages/SpaceGames';
import DrawAndColor from './pages/learning/DrawAndColor';
import WordMatch from './pages/learning/WordMatch';
import SpaceStorm from './pages/learning/SpaceStorm';
import SunObservation from './pages/learning/SunObservation';
import AuroraLearning from './pages/games/AuroraLearning';
import WordAdventure from './pages/games/WordAdventure';
import SunnyStroke from './pages/games/SunnyStroke';
import SolarBlast from './pages/games/SolarBlast';

function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen">
        <StarryBackground />
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/space-learning" element={<SpaceLearning />} />
          <Route path="/space-learning/draw-color" element={<DrawAndColor />} />
          <Route path="/space-learning/word-match" element={<WordMatch />} />
          <Route path="/space-learning/space-storm" element={<SpaceStorm />} />
          <Route path="/space-learning/sun-observation" element={<SunObservation />} />
          <Route path="/space-games" element={<SpaceGames />} />
          <Route path="/space-games/aurora-learning" element={<AuroraLearning />} />
          <Route path="/space-games/word-adventure" element={<WordAdventure />} />
          <Route path="/space-games/sunny-stroke" element={<SunnyStroke />} />
          <Route path="/space-games/solar-blast" element={<SolarBlast />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
