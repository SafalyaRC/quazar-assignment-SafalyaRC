export default function InteractiveSlider({ label, min, max, value, setValue }) {
  return (
    <div className="mb-4">
      <p className="mb-1 text-sm">{label}: <span className="font-bold">{value}</span></p>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-full accent-blue-500"
      />
    </div>
  );
}
