import { useEffect, useState } from "react";

function getCountdown(target: Date) {
  const distance = Math.max(0, target.getTime() - Date.now());
  return [
    { label: "Días", value: Math.floor(distance / 86_400_000) },
    { label: "Horas", value: Math.floor((distance / 3_600_000) % 24) },
    { label: "Min", value: Math.floor((distance / 60_000) % 60) },
    { label: "Seg", value: Math.floor((distance / 1_000) % 60) },
  ];
}

export default function useCountdown(target: Date) {
  const [countdown, setCountdown] = useState(() => getCountdown(target));

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown(target)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  return countdown;
}
