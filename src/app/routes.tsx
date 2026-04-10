import { createBrowserRouter } from "react-router";
import { Root } from "./components/root";
import { LoginScreen } from "./components/login-screen";
import { PlayerHub } from "./components/player-hub";
import { MasterDashboard } from "./components/master-dashboard";
import { CharacterCreator } from "./components/character-creator";
import { CharacterSheet } from "./components/character-sheet";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: LoginScreen },
      { path: "player", Component: PlayerHub },
      { path: "master", Component: MasterDashboard },
      { path: "character/create", Component: CharacterCreator },
      { path: "character/:characterId", Component: CharacterSheet },
    ],
  },
]);
