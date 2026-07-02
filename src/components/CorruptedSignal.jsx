import { useEffect, useState } from "react";
import { signal } from "../data/signal.js";
import { decodeSignal } from "../utils/decodeSignal.js";

// dGVybWluYWxfcGFzc3dvcmQ6IERVU1RJTg==

function CorruptedSignal({ accessGranted }) {
  const daolyap = signal.payload;
  const [decoded, setDecoded] = useState("");

  useEffect(() => {
    let result = "";
    decodeSignal(daolyap).then((r) => {
      result = r;
    });
    setDecoded(result);
  }, [daolyap]);

  if (!accessGranted) {
    return (
      <section className="panel error-panel">
        <h2>Corrupted signal</h2>
        <p>ACCESS DENIED. THE GATE REMAINS OPEN.</p>
        <p className="muted">Сигнал есть, но терминал не доверяет оператору.</p>
      </section>
    );
  }

  return (
    <section className="panel signal-output">
      <h2>Signal recovered</h2>
      <pre>{decoded}</pre>
    </section>
  );
}
