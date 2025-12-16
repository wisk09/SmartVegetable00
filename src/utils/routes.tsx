import { createBrowserRouter } from "react-router";
import { Layout } from "../components/Layout";
import { Dashboard } from "../pages/Dashboard";
import { VegetableLibrary } from "../pages/VegetableLibrary";
import { VegetableDetail } from "../pages/VegetableDetail";
import { ManageVegetables } from "../pages/ManageVegetables";
import { PlantingLog } from "../pages/PlantingLog";
import { Watering } from "../pages/Watering";
import { MiniGames } from "../pages/MiniGames";
import { MiniGameDemo } from "../pages/MiniGameDemo";
import { MemoryGame } from "../pages/MemoryGame";
import { QuizGame } from "../pages/QuizGame";
import { CustomGame } from "../pages/CustomGame";
import { Login } from "../pages/Login";
import { Register } from "../pages/Register";
import { UserProfile } from "../pages/UserProfile";
import { UserManagement } from "../pages/UserManagement";
import { Admin } from "../pages/Admin";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "vegetables", Component: VegetableLibrary },
      { path: "vegetables/:id", Component: VegetableDetail },
      { path: "manage-vegetables", Component: ManageVegetables },
      { path: "planting-log", Component: PlantingLog },
      { path: "watering", Component: Watering },
      { path: "mini-games", Component: MiniGames },
      { path: "mini-games/demo", Component: MiniGameDemo },
      { path: "mini-games/memory", Component: MemoryGame },
      { path: "mini-games/quiz", Component: QuizGame },
      { path: "mini-games/custom", Component: CustomGame },
      { path: "profile", Component: UserProfile },
      { path: "user-management", Component: UserManagement },
  { path: "admin", Component: Admin },
    ],
  },
]);