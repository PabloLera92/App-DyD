import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Root } from "./app/components/root";
import { LoginScreen } from "./app/components/login-screen";
import { PlayerHub } from "./app/components/player-hub";
import { MasterDashboard } from "./app/components/master-dashboard";
import { CharacterCreator } from "./app/components/character-creator";
import { CharacterSheet } from "./app/components/character-sheet";
import { LanguageToggle } from "./app/components/language-toggle";

export default function App() {
  return (
    <Router>
      <div className="relative">
        {/* Global Language Toggle */}
        <div className="fixed top-6 left-6 z-[100]">
          <LanguageToggle />
        </div>
        
        <Routes>
          <Route path="/" element={<Root />}>
            <Route index element={<LoginScreen />} />
            <Route path="player" element={<PlayerHub />} />
            <Route path="master" element={<MasterDashboard />} />
            <Route path="character/create" element={<CharacterCreator />} />
            <Route path="character/:characterId" element={<CharacterSheet />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}
