import { useNavigate } from "react-router-dom";
import { roadmapFields } from "../data/roadmapData";

function Roadmap() {
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="text-white text-2xl font-medium mb-2">Explore Roadmaps</h1>
      <p className="text-gray-400 text-sm mb-8">
        Choose a field to see your complete learning path
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {roadmapFields.map((field) => {
          const Icon = field.icon;
          return (
            <div
              key={field.id}
              className="bg-white/[0.03] border border-white/10 rounded-xl p-4 flex flex-col gap-3 hover:border-[#7F77DD]/50 hover:bg-white/[0.05] transition-all cursor-pointer"
              onClick={() => navigate(`/roadmap/${field.id}`)}
            >
              <Icon size={22} color={field.color} />
              <p className="text-white text-sm font-medium">{field.title}</p>
              {field.steps.length === 0 ? (
                <span className="text-xs text-gray-500">Coming Soon</span>
              ) : (
                <span className="text-xs text-[#AFA9EC]">
                  {field.steps.length} steps
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Roadmap;