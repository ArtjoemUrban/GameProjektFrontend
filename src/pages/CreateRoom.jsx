import { createSignal } from "solid-js";
import { useNavigate } from "@solidjs/router";

export default function Join() {
  const [roomCode, setRoomCode] = createSignal("");
  const [name, setName] = createSignal("");
  const navigate = useNavigate();

  function join() {
    if (!roomCode() || !name()) return;
    navigate(`/room/${roomCode()}`, {
      state: { name: name() }
    });
  }

  return (
    <div class="max-w-md mx-auto mt-10 space-y-4">
      <h1 class="text-2xl font-bold">Join Room</h1>

      <input
        class="w-full border p-2 rounded"
        placeholder="Room Code"
        value={roomCode()}
        onInput={(e) => setRoomCode(e.target.value)}
      />

      <input
        class="w-full border p-2 rounded"
        placeholder="Your Name"
        value={name()}
        onInput={(e) => setName(e.target.value)}
      />

      <button
        onClick={join}
        class="w-full bg-blue-600 text-white py-2 rounded"
      >
        Continue
      </button>
    </div>
  );
}
