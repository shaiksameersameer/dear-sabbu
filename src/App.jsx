import { useEffect, useState } from "react";
import Loading from "./components/Loading";
import Welcome from "./components/Welcome";
import Story from "./components/Story";
import Letter from "./components/Letter";

function App() {
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState("welcome");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loading />;

  if (page === "welcome") {
    return <Welcome onStart={() => setPage("story")} />;
  }

  if (page === "story") {
    return <Story finish={() => setPage("letter")} />;
  }

  if (page === "letter") {
    return <Letter />;
  }

  return null;
}

export default App;