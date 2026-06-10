import { useEffect, useMemo, useState } from "react";

export default function Simulator({ simulation, title }) {
  const [isButtonPressed, setIsButtonPressed] = useState(true);
  const [pulse, setPulse] = useState(false);
  const [distance, setDistance] = useState(22);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPulse((current) => !current);
      setDistance((current) => (current <= 8 ? 28 : current - 4));
    }, 900);

    return () => window.clearInterval(timer);
  }, [simulation.type]);

  const state = useMemo(() => {
    if (simulation.type === "distance") {
      return {
        isLedOn: distance < simulation.triggerCm,
        readout: `${distance} cm`,
        label: "proximity scan"
      };
    }

    if (simulation.type === "servo") {
      return {
        isLedOn: isButtonPressed,
        readout: isButtonPressed && pulse ? "90 deg" : "0 deg",
        label: "servo angle"
      };
    }

    return {
      isLedOn: isButtonPressed && pulse,
      readout: isButtonPressed ? "button pressed" : "button released",
      label: "input state"
    };
  }, [distance, isButtonPressed, pulse, simulation]);

  return (
    <section className="panel simulator-panel">
      <div className="panel-heading split-heading">
        <div>
          <p className="eyebrow">Live simulator</p>
          <h2>{title}</h2>
        </div>
        <button
          className={`toggle-button ${isButtonPressed ? "active" : ""}`}
          onClick={() => setIsButtonPressed((current) => !current)}
          aria-pressed={isButtonPressed}
        >
          BTN
        </button>
      </div>

      <div className="circuit-stage">
        <div className="arduino-board">
          <span>UNO</span>
          <div className="pin-row">
            {Array.from({ length: 10 }, (_, index) => (
              <i key={index} />
            ))}
          </div>
        </div>

        <div className="wire wire-a" />
        <div className="wire wire-b" />

        {simulation.type === "servo" ? (
          <div className="servo" style={{ "--angle": state.readout === "90 deg" ? "42deg" : "-42deg" }}>
            <div />
          </div>
        ) : (
          <div className={`led ${state.isLedOn ? "on" : ""}`}>
            <span />
          </div>
        )}

        {simulation.type === "distance" && (
          <div className="sensor">
            <i />
            <i />
          </div>
        )}
      </div>

      <div className="telemetry">
        <span>{state.label}</span>
        <strong>{state.readout}</strong>
      </div>
    </section>
  );
}
