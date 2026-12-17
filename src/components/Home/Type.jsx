import Typewriter from "typewriter-effect";
import { PROFILE } from "../../data/portfolio";

function Type() {
  return (
    <Typewriter
      options={{
        strings: PROFILE.roles,
        autoStart: true,
        loop: true,
        deleteSpeed: 45,
        cursor: "_",
        delay: 70,
        pauseFor: 1600,
        wrapperClassName: "typewriter-text",
        cursorClassName: "typewriter-cursor",
      }}
    />
  );
}

export default Type;