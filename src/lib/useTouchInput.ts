import { useEffect, useState } from "react";

export function useTouchInput() {
  // Keep touch devices on the lighter animation path during hydration.
  const [touchInput, setTouchInput] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setTouchInput(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return touchInput;
}
