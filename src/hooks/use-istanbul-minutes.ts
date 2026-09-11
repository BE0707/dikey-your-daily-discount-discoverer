import { useEffect, useState } from "react";
import { getIstanbulMinutes } from "@/lib/format";

/** Current time of day in Antalya, in minutes after midnight. Re-reads every 30 seconds. */
export const useIstanbulMinutes = () => {
  const [minutes, setMinutes] = useState(getIstanbulMinutes);

  useEffect(() => {
    const timer = window.setInterval(() => setMinutes(getIstanbulMinutes()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return minutes;
};
