export default function Card({ title, description, icon, color, details, isActive, onClick }) {
  return (
    <div
      className={`p-4 rounded-lg shadow-lg cursor-pointer transition transform hover:scale-105 ${color}`}
      onClick={onClick}
    >
      <h3 className="text-lg font-semibold flex items-center gap-2">
        {icon} {title}
      </h3>
      <p className="text-gray-200 mt-2 text-sm">{description}</p>

      {isActive && (
        <div className="mt-3 text-sm text-gray-100 border-t border-gray-400 pt-2">
          {details}
        </div>
      )}
    </div>
  );
}
