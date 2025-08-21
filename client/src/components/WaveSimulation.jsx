import { useEffect, useRef } from "react";

export default function WaveSimulation({ amplitude, frequency }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = 200;
    };
    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    let time = 0;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.moveTo(0, canvas.height / 2);

      for (let x = 0; x < canvas.width; x++) {
        const y =
          canvas.height / 2 +
          amplitude * Math.sin((x / 30) * frequency + time);
        ctx.lineTo(x, y);
      }

      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2;
      ctx.stroke();

      time += 0.05;
      requestAnimationFrame(draw);
    }

    draw();

    return () => window.removeEventListener("resize", resizeCanvas);
  }, [amplitude, frequency]);

  return (
    <canvas
      ref={canvasRef}
      className="bg-gray-900 rounded-md w-full h-48"
    />
  );
}
