'use client';


import React, { useRef, useEffect, useState } from "react";
import SpeedGauge, { GaugeHandle } from "./components/Gauge";

export default function Home() {
  const gaugeRef = useRef<GaugeHandle>(null);
  
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="flex flex-col items-center p-10">
      <SpeedGauge ref={gaugeRef} initialValue={50} pixelSize={400} />
      <button
        onClick={() => {
          if (gaugeRef.current) {
            const currentSpeed = gaugeRef.current.setValue(0);
            console.log(`Current Speed: ${currentSpeed} km/h`);
          }
        }}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Set Current Speed to 0
      </button>
      <div>

        <button
          onClick={() => {
            if (gaugeRef.current) {
              gaugeRef.current.decreaseValue(10);
            }
          }}
          className="mt-4 px-4 py-2 mx-4 bg-red-500 text-white rounded"
        >
          -
        </button>
        <button
          onClick={() => {
            if (gaugeRef.current) {
              gaugeRef.current.increaseValue(10);
            }
          }}
          className="mt-4 px-4 py-2 mx-4 bg-red-500 text-white rounded"
        >
          +
        </button>
      </div>
    </main>
  );
}

