import { createSignal, onMount } from "solid-js";
import { useParams, useLocation } from "@solidjs/router";
import { socket } from "../socket";

export default function Lobby() {
  const { roomCode } = useParams();
  const location = useLocation();
  const playerName = location.state?.name;

  const [players, setPlayers] = createSignal([]);
  const [selectedChar, setSelectedChar] = createSignal(null);

  const characters = [1, 2, 3, 4];

  onMount(() => {
    socket.emit("joinRoom", {
      roomCode,
      name: playerName
    });

    socket.on("roomUpdated", (room) => {
      setPlayers(room.players);
    });
  });

  const taken = () => players().map(p => p.character);

  function selectCharacter(char) {
    if (taken().includes(char)) return;

    setSelectedChar(char);
    socket.emit("selectCharacter", { roomCode, character: char });
  }

  function ready() {
    socket.emit("setReady", { roomCode });
  }

  return (
    <div class="max-w-md mx-auto mt-10 space-y-4">
      <h1 class="text-xl font-bold">Room {roomCode}</h1>

      <div class="flex gap-2">
        {characters.map(char => (
          <button
            disabled={taken().includes(char)}
            onClick={() => selectCharacter(char)}
            class={`flex-1 py-2 rounded
              ${taken().includes(char)
                ? "bg-red-500 text-white"
                : selectedChar() === char
                ? "bg-green-500 text-white"
                : "bg-gray-200"}`}
          >
            Character {char}
          </button>
        ))}
      </div>

      <button
        onClick={ready}
        class="w-full bg-green-600 text-white py-2 rounded"
      >
        I'm Ready
      </button>

      <ul class="text-sm">
        {players().map(p => (
          <li>
            {p.name} ({p.character})
            {p.ready && <span class="text-green-600 ml-2">✔</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
