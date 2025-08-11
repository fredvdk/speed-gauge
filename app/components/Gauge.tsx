"use client";

import { useState, forwardRef, useImperativeHandle } from "react";
import { motion } from "framer-motion";

export type GaugeHandle = {
    getValue: () => number;
    setValue: (newValue: number) => void;
    decreaseValue: (amount: number) => void;
    increaseValue: (amount: number) => void;
};

type GaugeProps = {
    initialValue?: number;
    minValue?: number;
    maxValue?: number;
    unit?: string;
    pixelSize?: number; 
};

const toNextMultipleOf160 = (value: number) => {
    return Math.ceil(value / 160) * 160;
}


const Gauge = forwardRef<GaugeHandle, GaugeProps>(
    ({ initialValue = 0, minValue = 0, maxValue = 1080, unit = "mph", pixelSize = 200 }, ref) => {
        const [value, setValue] = useState(initialValue);
        
        // Expose methods to parent via ref
        useImperativeHandle(ref, () => ({
            getValue: () => value,
            setValue: (newValue: number) =>
                setValue(Math.min(maxValue, Math.max(minValue, newValue))),
            increaseValue: (amount: number) => setValue(s => Math.min(maxValue, s + amount)),
            decreaseValue: (amount: number) => setValue(s => Math.max(minValue, s - amount))

        }));

       

        const scaleMarksInDegrees = 5; // marks every 5 degrees
        const gaugeArc = 320; // full gauge arc in degrees
        const offSetArc = 20; // offset from 180 left and right
        const numberOfLabels = 33; // number of labels based on arc and scale marks

        maxValue = toNextMultipleOf160(maxValue); // round up max speed to next multiple of 160
        const percentage = (value / maxValue) * gaugeArc;

       // const increaseValue = (amount: number) => setValue(s => Math.min(maxValue, s + amount))
       // const decreaseValue = (amount: number) => setValue(s => Math.max(minValue, s - amount))
        return (
            <div className="flex flex-col items-center">
                <div className="relative border-1 border-gray-300 rounded-lg overflow-hidden"
                    style={{ width: `${pixelSize + "px"}`, height: `${pixelSize + "px"}` }}>

                    <svg
                        viewBox="0 0 100 100"
                        className="absolute top-0 left-0 w-full h-full"
                    >

                        {Array.from({ length: 360 / scaleMarksInDegrees }).map((_, i) => {
                            const angle = (i * scaleMarksInDegrees) * (Math.PI / 180);
                            const rOuter = 48;
                            const rInner = i % 2 === 0 ? 40 : 44; // longer for major marks
                            const x1 = 50 + rInner * Math.cos(angle);
                            const y1 = 50 + rInner * Math.sin(angle);
                            const x2 = 50 + rOuter * Math.cos(angle);
                            const y2 = 50 + rOuter * Math.sin(angle);
                            return (
                                <line
                                    key={i}
                                    x1={x1}
                                    y1={y1}
                                    x2={x2}
                                    y2={y2}
                                    stroke="#888"
                                    strokeWidth={i % 2 === 0 ? 1 : 0.5}
                                />
                            );
                        })}
                        {/* Optional: Add labels for major marks */}
                        {Array.from({ length: numberOfLabels }).map((_, i) => {
                            const value = i * (scaleMarksInDegrees * 2 * maxValue / gaugeArc); // double for major marks
                            const angle = (-270 + offSetArc + (i * 10)) * (Math.PI / 180);
                            const rLabel = 35;
                            const x = 50 + rLabel * Math.cos(angle);
                            const y = 50 + rLabel * Math.sin(angle) + 3;
                            return (
                                <text
                                    key={i}
                                    x={x}
                                    y={y}
                                    textAnchor="middle"
                                    fontSize="3"
                                    fill="#444"
                                    
                                >
                                    {value}
                                </text>
                            );
                        })}
                    </svg>

                    {/* Needle */}
                    <motion.div
                        className="absolute w-0 border-1 border-red-500 rounded-full"
                        style={{
                            height: `${0.4 * pixelSize}px`,
                            top: `${0.1 * pixelSize}px`,
                            left: "50%",
                            transform: `translateX(-50%)`, // center horizontally
                            transformOrigin: `50% 100%`, // origin at bottom center of needle (center of gauge)
                        }}
                        animate={{ rotate: percentage - 180 + offSetArc }} // rotate around the center
                        transition={{ type: "spring", stiffness: 120, damping: 120 }}
                    >

                    </motion.div>
                    <div
                        className="absolute text-center"
                        style={{
                            top: `${0.7 * pixelSize}px`,
                            left: "50%",
                            transform: "translateX(-50%)",
                            fontSize: `${0.06 * pixelSize}px`,
                            fontFamily: "'Roboto Mono', monospace",
                            color: "#333"
                        }}
                    >
                        {value} {unit}
                    </div>

                </div>
               
            </div>
        );
    }
);

Gauge.displayName = "Gauge";

export default Gauge;
