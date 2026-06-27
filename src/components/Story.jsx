import { useState } from "react";
import { motion } from "framer-motion";
import storyData from "../data/storyData";
import "../styles/story.css";

export default function Story({ finish }) {
  const [current, setCurrent] = useState(0);

  const story = storyData[current];

  const nextStory = () => {
    if (current < storyData.length - 1) {
      setCurrent(current + 1);
    } else {
      finish();
    }
  };

  return (
    <motion.div
      className="story"
      key={story.id}
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
    >
      {story.date && <h3>{story.date}</h3>}

      <h1>{story.title}</h1>

      <img src={story.image} alt={story.title} />

      <p>{story.text}</p>

      <button onClick={nextStory}>
        {current === storyData.length - 1
          ? "Open Letter 💌"
          : "Next Memory ❤️"}
      </button>
    </motion.div>
  );
}