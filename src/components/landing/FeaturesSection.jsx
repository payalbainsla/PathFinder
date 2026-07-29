import { Route, Code, MessageSquare, FileText } from "lucide-react";

const features = [
  {
    icon: Route,
    title: "Roadmaps",
    description: "Personalized learning path",
    color: "#AFA9EC"
  },
  {
    icon: Code,
    title: "DSA Practice",
    description: "Guided problem sheets",
    color: "#5DCAA5"
  },
  {
    icon: MessageSquare,
    title: "Mock Interviews",
    description: "AI interview simulator",
    color: "#F0997B"
  },
  {
    icon: FileText,
    title: "Resume Builder",
    description: "Job-ready in minutes",
    color: "#ED93B1"
  }
];

function FeaturesSection() {
  return (
    <section id="features" className="px-6 py-16 bg-[#0F0B1A]">
      
      <p className="text-gray-500 text-xs text-center tracking-wide mb-8">
        EVERYTHING YOU NEED, IN ONE PLACE
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div 
              key={index}
              className="bg-white/[0.03] border border-white/10 rounded-xl p-5"
            >
              <Icon size={24} color={feature.color} />
              <p className="text-white font-medium mt-3">{feature.title}</p>
              <p className="text-gray-400 text-sm mt-1">{feature.description}</p>
            </div>
          );
        })}
      </div>

    </section>
  );
}

export default FeaturesSection;