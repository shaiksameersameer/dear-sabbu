import "../styles/welcome.css";

export default function Welcome({ onStart }) {
  return (
    <div className="welcome-screen">
      <h1>Dear Sabbu ❤️</h1>

      <p>Hey Princess 👑</p>

      <button onClick={onStart}>
        Begin Our Journey ❤️
      </button>
    </div>
  );
}