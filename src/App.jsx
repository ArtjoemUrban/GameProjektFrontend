import { Route } from "@solidjs/router";
import Join from "./pages/Join";
import Lobby from "./pages/Lobby";
import CreateRoom from "./pages/CreateRoom";

export default function App() {
  return (
    <>
      <Route path="/createRoom" component={CreateRoom} />
      <Route path="/" component={Join} />
      <Route path="/room/:roomCode" component={Lobby} />
    </>
  );
}
