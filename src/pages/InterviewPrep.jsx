import { useState } from "react";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { hrQuestions, technicalTopics, companies } from "../data/interviewData";
import MockInterview from "../components/dashboard/MockInterview";
function InterviewPrep() {
  const [activeTab, setActiveTab] = useState("hr");
  const [expandedHR, setExpandedHR] = useState(null);
  const [expandedTopic, setExpandedTopic] = useState(null);
  const [expandedQ, setExpandedQ] = useState(null);
  const [expandedCompany, setExpandedCompany] = useState(null);

  return (
    <div className="max-w-3xl">
      <h1 className="text-white text-2xl font-medium mb-2">Interview Prep</h1>
      <p className="text-gray-400 text-sm mb-6">
        Prepare for HR, Technical rounds and company-specific interviews
      </p>

      {/* Tabs */}
      <div className="flex gap-3 mb-6">
        {[
          { id: "hr", label: "🎤 HR Questions" },
          { id: "technical", label: "💻 Technical" },
          { id: "companies", label: "🏢 Companies" },
          { id: "mock", label: "🎯 Mock Interview" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm border transition-all ${
              activeTab === tab.id
                ? "bg-[#7F77DD] text-white border-[#7F77DD]"
                : "bg-white/[0.03] text-gray-400 border-white/10"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* HR Questions Tab */}
      {activeTab === "hr" && (
        <div>
          <p className="text-gray-500 text-xs tracking-wide mb-4">
            COMMON HR INTERVIEW QUESTIONS
          </p>
          <div className="flex flex-col gap-3">
            {hrQuestions.map((item) => (
              <div
                key={item.id}
                className="bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedHR(expandedHR === item.id ? null : item.id)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <p className="text-white text-sm font-medium">{item.question}</p>
                  {expandedHR === item.id
                    ? <ChevronUp size={16} color="#6B7280" />
                    : <ChevronDown size={16} color="#6B7280" />
                  }
                </button>

                {expandedHR === item.id && (
                  <div className="px-4 pb-4 border-t border-white/[0.05]">
                    <div className="bg-[#7F77DD]/10 border border-[#7F77DD]/20 rounded-lg p-3 mb-3 mt-3">
                      <p className="text-[#AFA9EC] text-xs font-medium mb-1">💡 Tip</p>
                      <p className="text-gray-300 text-sm">{item.tip}</p>
                    </div>
                    <p className="text-gray-500 text-xs font-medium mb-1">SAMPLE ANSWER</p>
                    <p className="text-gray-300 text-sm leading-relaxed">{item.sampleAnswer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Technical Tab */}
      {activeTab === "technical" && (
        <div>
          <p className="text-gray-500 text-xs tracking-wide mb-4">
            TECHNICAL INTERVIEW QUESTIONS BY TOPIC
          </p>
          <div className="flex flex-col gap-3">
            {technicalTopics.map((topic) => (
              <div
                key={topic.id}
                className="bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => {
                    setExpandedTopic(expandedTopic === topic.id ? null : topic.id);
                    setExpandedQ(null);
                  }}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{topic.icon}</span>
                    <div>
                      <p className="text-white text-sm font-medium">{topic.title}</p>
                      <p className="text-gray-500 text-xs">{topic.questions.length} questions</p>
                    </div>
                  </div>
                  {expandedTopic === topic.id
                    ? <ChevronUp size={16} color="#6B7280" />
                    : <ChevronDown size={16} color="#6B7280" />
                  }
                </button>

                {expandedTopic === topic.id && (
                  <div className="border-t border-white/[0.05]">
                    {topic.questions.map((q, qIndex) => (
                      <div key={qIndex} className="border-b border-white/[0.03] last:border-0">
                        <button
                          onClick={() => setExpandedQ(expandedQ === `${topic.id}-${qIndex}` ? null : `${topic.id}-${qIndex}`)}
                          className="w-full flex items-center justify-between px-4 py-3 text-left"
                        >
                          <p className="text-gray-300 text-sm">{q.q}</p>
                          {expandedQ === `${topic.id}-${qIndex}`
                            ? <ChevronUp size={14} color="#6B7280" />
                            : <ChevronDown size={14} color="#6B7280" />
                          }
                        </button>
                        {expandedQ === `${topic.id}-${qIndex}` && (
                          <div className="px-4 pb-3">
                            <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-3">
                              <p className="text-green-400 text-xs font-medium mb-1">✅ Answer</p>
                              <p className="text-gray-300 text-sm">{q.a}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Companies Tab */}
      {activeTab === "companies" && (
        <div>
          <p className="text-gray-500 text-xs tracking-wide mb-4">
            COMPANY-WISE INTERVIEW PREPARATION
          </p>
          <div className="flex flex-col gap-4">
            {companies.map((company) => (
              <div
                key={company.id}
                className="bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedCompany(expandedCompany === company.id ? null : company.id)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: `${company.color}20`, border: `1px solid ${company.color}40` }}
                    >
                      <span style={{ color: company.color }}>{company.name[0]}</span>
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{company.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-gray-500 text-xs">{company.type}</span>
                        <span className="text-gray-600 text-xs">•</span>
                        <span className="text-xs" style={{ color: company.color }}>
                          {company.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>
                  {expandedCompany === company.id
                    ? <ChevronUp size={16} color="#6B7280" />
                    : <ChevronDown size={16} color="#6B7280" />
                  }
                </button>

                {expandedCompany === company.id && (
                  <div className="px-4 pb-4 border-t border-white/[0.05]">

                    {/* Process */}
                    <div className="mt-4 mb-4">
                      <p className="text-gray-500 text-xs font-medium mb-2">INTERVIEW PROCESS</p>
                      <div className="flex flex-wrap gap-2">
                        {company.process.map((step, i) => (
                          <div key={i} className="flex items-center gap-1">
                            <span className="bg-white/[0.05] text-gray-300 text-xs px-3 py-1 rounded-full">
                              {i + 1}. {step}
                            </span>
                            {i < company.process.length - 1 && (
                              <span className="text-gray-600 text-xs">→</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Focus Areas */}
                    <div className="mb-4">
                      <p className="text-gray-500 text-xs font-medium mb-2">FOCUS AREAS</p>
                      <div className="flex flex-wrap gap-2">
                        {company.focusAreas.map((area, i) => (
                          <span
                            key={i}
                            className="text-xs px-3 py-1 rounded-full border"
                            style={{
                              backgroundColor: `${company.color}10`,
                              borderColor: `${company.color}30`,
                              color: company.color
                            }}
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Tips */}
                    <div className="mb-4">
                      <p className="text-gray-500 text-xs font-medium mb-2">PREPARATION TIPS</p>
                      <div className="flex flex-col gap-2">
                        {company.tips.map((tip, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <span className="text-[#AFA9EC] text-xs mt-0.5">•</span>
                            <p className="text-gray-300 text-sm">{tip}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Resources */}
                    {company.resources.length > 0 && (
                      <div>
                        <p className="text-gray-500 text-xs font-medium mb-2">RESOURCES</p>
                        <div className="flex flex-wrap gap-2">
                          {company.resources.map((res, i) => (
                            
                            <a  key={i}
                              href={res.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 bg-[#7F77DD]/10 text-[#AFA9EC] text-xs px-3 py-1.5 rounded-full border border-[#7F77DD]/20 hover:bg-[#7F77DD]/20"
                            >
                              {res.name}
                              <ExternalLink size={10} />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
           </div>
        </div>
      )}
        {activeTab === "mock" && (
  <MockInterview />
)}
         
    </div>
    
  );
}

export default InterviewPrep;