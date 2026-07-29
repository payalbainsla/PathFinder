import { UserPlus, Sparkles, Map, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Sign Up",
    description: "Create your free account in seconds"
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AI Career Guidance",
    description: "Confused about which field to choose? Our AI asks about your skills and interests, then suggests the best path — Web Dev, AI/ML, Data Analyst, and more"
  },
  {
    number: "03",
    icon: Map,
    title: "Get Your Roadmap",
    description: "Receive a complete beginner-to-advanced roadmap for your chosen field, with curated YouTube series and course recommendations"
  },
  {
    number: "04",
    icon: Rocket,
    title: "Start Learning",
    description: "Follow your personalized roadmap and begin your career journey"
  }
];

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="px-6 py-16 bg-[#0F0B1A]">
      
      <h2 className="text-white text-2xl md:text-3xl font-medium text-center mb-2">
        How PathFinder Works
      </h2>
      <p className="text-gray-400 text-sm text-center mb-12 max-w-md mx-auto">
        From confusion to clarity — your career journey in 4 simple steps
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div 
              key={step.number}
              className="flex gap-4 bg-white/[0.03] border border-white/10 rounded-xl p-5"
            >
              <div className="flex-shrink-0">
                <div className="bg-[#7F77DD]/15 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Icon size={22} color="#AFA9EC" />
                </div>
              </div>
              <div>
                <p className="text-gray-500 text-xs font-medium mb-1">
                  STEP {step.number}
                </p>
                <p className="text-white font-medium mb-1">{step.title}</p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}

export default HowItWorksSection;