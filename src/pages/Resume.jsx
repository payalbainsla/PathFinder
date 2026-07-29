import { useState, useRef } from "react";
import { useUser } from "../context/UserContext";
import { Download, Plus, Trash2 } from "lucide-react";

function Resume() {
  const { user } = useUser();
  const resumeRef = useRef();

  const [template, setTemplate] = useState("fresher");
  const [formData, setFormData] = useState({
    // Personal
    name: user.name || "",
    email: user.email || "",
    phone: user.phone || "",
    location: "",
    linkedin: "",
    github: "",

    // Objective
    objective: "",

    // Education
    college: "",
    degree: "",
    year: "",
    cgpa: "",

    // Skills (auto-filled from PathFinder)
    skills: user.skills?.learned || [],

    // Projects
    projects: [
      { id: 1, name: "", tech: "", link: "", points: [""] }
    ],

    // Experience (experienced template)
    experience: [
      { id: 1, company: "", role: "", duration: "", points: [""] }
    ],

    // Certifications
    certifications: [""],

    // Achievements
    achievements: [""]
  });

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleProjectChange = (id, field, value) => {
    setFormData({
      ...formData,
      projects: formData.projects.map((p) =>
        p.id === id ? { ...p, [field]: value } : p
      )
    });
  };

  const handleProjectPoint = (projectId, pointIndex, value) => {
    setFormData({
      ...formData,
      projects: formData.projects.map((p) =>
        p.id === projectId
          ? { ...p, points: p.points.map((pt, i) => i === pointIndex ? value : pt) }
          : p
      )
    });
  };

  const addProjectPoint = (projectId) => {
    setFormData({
      ...formData,
      projects: formData.projects.map((p) =>
        p.id === projectId ? { ...p, points: [...p.points, ""] } : p
      )
    });
  };

  const addProject = () => {
    setFormData({
      ...formData,
      projects: [
        ...formData.projects,
        { id: Date.now(), name: "", tech: "", link: "", points: [""] }
      ]
    });
  };

  const removeProject = (id) => {
    setFormData({
      ...formData,
      projects: formData.projects.filter((p) => p.id !== id)
    });
  };

  const handleExperienceChange = (id, field, value) => {
    setFormData({
      ...formData,
      experience: formData.experience.map((e) =>
        e.id === id ? { ...e, [field]: value } : e
      )
    });
  };

  const handleExperiencePoint = (expId, pointIndex, value) => {
    setFormData({
      ...formData,
      experience: formData.experience.map((e) =>
        e.id === expId
          ? { ...e, points: e.points.map((pt, i) => i === pointIndex ? value : pt) }
          : e
      )
    });
  };

  const addExperience = () => {
    setFormData({
      ...formData,
      experience: [
        ...formData.experience,
        { id: Date.now(), company: "", role: "", duration: "", points: [""] }
      ]
    });
  };

  const handleArrayChange = (field, index, value) => {
    const updated = [...formData[field]];
    updated[index] = value;
    setFormData({ ...formData, [field]: updated });
  };

  const addArrayItem = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ""] });
  };

  const handleDownloadPDF = async () => {
    const html2pdf = (await import("html2pdf.js")).default;
    const element = resumeRef.current;
    const opt = {
      margin: 0.5,
      filename: `${formData.name || "resume"}_resume.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
    };
    html2pdf().set(opt).from(element).save();
  };

  const inputClass = "w-full bg-[#0F0B1A] text-white border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#7F77DD]/50 placeholder:text-gray-600";
  const labelClass = "text-gray-400 text-xs block mb-1";
  const sectionClass = "bg-white/[0.03] border border-white/10 rounded-xl p-5 mb-4";

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-white text-2xl font-medium">Resume Builder</h1>
          <p className="text-gray-400 text-sm mt-1">
            ATS-friendly resume — skills auto-filled from your PathFinder journey
          </p>
        </div>
        <button
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 bg-[#7F77DD] text-white px-5 py-2.5 rounded-lg text-sm font-medium"
        >
          <Download size={16} />
          Download PDF
        </button>
      </div>

      {/* Template selector */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setTemplate("fresher")}
          className={`px-4 py-2 rounded-lg text-sm border transition-all ${
            template === "fresher"
              ? "bg-[#7F77DD] text-white border-[#7F77DD]"
              : "bg-white/[0.03] text-gray-400 border-white/10"
          }`}
        >
          🎓 Fresher Template
        </button>
        <button
          onClick={() => setTemplate("experienced")}
          className={`px-4 py-2 rounded-lg text-sm border transition-all ${
            template === "experienced"
              ? "bg-[#7F77DD] text-white border-[#7F77DD]"
              : "bg-white/[0.03] text-gray-400 border-white/10"
          }`}
        >
          💼 Experienced Template
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* LEFT — Form */}
        <div>

          {/* Personal Info */}
          <div className={sectionClass}>
            <p className="text-white text-sm font-medium mb-4">Personal Information</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Full Name *</label>
                <input className={inputClass} value={formData.name} onChange={(e) => handleChange("name", e.target.value)} placeholder="Payal Bainsla" />
              </div>
              <div>
                <label className={labelClass}>Email *</label>
                <input className={inputClass} value={formData.email} onChange={(e) => handleChange("email", e.target.value)} placeholder="email@gmail.com" />
              </div>
              <div>
                <label className={labelClass}>Phone *</label>
                <input className={inputClass} value={formData.phone} onChange={(e) => handleChange("phone", e.target.value)} placeholder="+91 9999999999" />
              </div>
              <div>
                <label className={labelClass}>Location</label>
                <input className={inputClass} value={formData.location} onChange={(e) => handleChange("location", e.target.value)} placeholder="Delhi, India" />
              </div>
              <div>
                <label className={labelClass}>LinkedIn URL</label>
                <input className={inputClass} value={formData.linkedin} onChange={(e) => handleChange("linkedin", e.target.value)} placeholder="linkedin.com/in/username" />
              </div>
              <div>
                <label className={labelClass}>GitHub URL</label>
                <input className={inputClass} value={formData.github} onChange={(e) => handleChange("github", e.target.value)} placeholder="github.com/username" />
              </div>
            </div>
          </div>

          {/* Objective */}
          <div className={sectionClass}>
            <p className="text-white text-sm font-medium mb-1">Career Objective</p>
            <p className="text-gray-500 text-xs mb-3">2-3 lines about your goal — mention the role you want</p>
            <textarea
              rows={3}
              className={`${inputClass} resize-none`}
              value={formData.objective}
              onChange={(e) => handleChange("objective", e.target.value)}
              placeholder="Motivated Computer Science graduate seeking a Java Backend Developer role where I can apply my skills in Spring Boot and REST APIs to build scalable systems..."
            />
          </div>

          {/* Education */}
          <div className={sectionClass}>
            <p className="text-white text-sm font-medium mb-4">Education</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className={labelClass}>College/University *</label>
                <input className={inputClass} value={formData.college} onChange={(e) => handleChange("college", e.target.value)} placeholder="JP Knowledge Park, MDU Rohtak" />
              </div>
              <div>
                <label className={labelClass}>Degree *</label>
                <input className={inputClass} value={formData.degree} onChange={(e) => handleChange("degree", e.target.value)} placeholder="B.Tech Computer Science" />
              </div>
              <div>
                <label className={labelClass}>Passing Year *</label>
                <input className={inputClass} value={formData.year} onChange={(e) => handleChange("year", e.target.value)} placeholder="2025" />
              </div>
              <div>
                <label className={labelClass}>CGPA/Percentage</label>
                <input className={inputClass} value={formData.cgpa} onChange={(e) => handleChange("cgpa", e.target.value)} placeholder="8.5 CGPA / 85%" />
              </div>
            </div>
          </div>

          {/* Skills — auto-filled */}
          <div className={sectionClass}>
            <p className="text-white text-sm font-medium mb-1">Skills</p>
            <p className="text-gray-500 text-xs mb-3">
              ✨ Auto-filled from your PathFinder journey ({formData.skills.length} skills)
            </p>
            <div className="flex flex-wrap gap-2">
              {formData.skills.length > 0 ? (
                formData.skills.map((skill) => (
                  <span key={skill} className="bg-[#7F77DD]/10 text-[#AFA9EC] border border-[#7F77DD]/20 text-xs px-3 py-1 rounded-full">
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-gray-500 text-xs">
                  No skills yet — complete roadmap steps to auto-fill skills here!
                </p>
              )}
            </div>
          </div>

          {/* Projects */}
          <div className={sectionClass}>
            <div className="flex items-center justify-between mb-4">
              <p className="text-white text-sm font-medium">Projects</p>
              <button onClick={addProject} className="text-[#AFA9EC] text-xs flex items-center gap-1">
                <Plus size={12} /> Add Project
              </button>
            </div>

            {formData.projects.map((project, pIndex) => (
              <div key={project.id} className="border border-white/[0.05] rounded-lg p-4 mb-3">
                <div className="flex justify-between mb-3">
                  <p className="text-gray-400 text-xs">Project {pIndex + 1}</p>
                  {formData.projects.length > 1 && (
                    <button onClick={() => removeProject(project.id)}>
                      <Trash2 size={12} color="#6B7280" />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <div>
                    <label className={labelClass}>Project Name</label>
                    <input className={inputClass} value={project.name} onChange={(e) => handleProjectChange(project.id, "name", e.target.value)} placeholder="PathFinder" />
                  </div>
                  <div>
                    <label className={labelClass}>Tech Stack</label>
                    <input className={inputClass} value={project.tech} onChange={(e) => handleProjectChange(project.id, "tech", e.target.value)} placeholder="React, Spring Boot, MySQL" />
                  </div>
                  <div className="col-span-2">
                    <label className={labelClass}>GitHub/Live Link</label>
                    <input className={inputClass} value={project.link} onChange={(e) => handleProjectChange(project.id, "link", e.target.value)} placeholder="github.com/username/project" />
                  </div>
                </div>
                {project.points.map((point, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input
                      className={inputClass}
                      value={point}
                      onChange={(e) => handleProjectPoint(project.id, i, e.target.value)}
                      placeholder="• Built REST APIs with Spring Boot serving 1000+ requests"
                    />
                  </div>
                ))}
                <button onClick={() => addProjectPoint(project.id)} className="text-gray-500 text-xs mt-1">
                  + Add point
                </button>
              </div>
            ))}
          </div>

          {/* Experience — only for experienced template */}
          {template === "experienced" && (
            <div className={sectionClass}>
              <div className="flex items-center justify-between mb-4">
                <p className="text-white text-sm font-medium">Experience</p>
                <button onClick={addExperience} className="text-[#AFA9EC] text-xs flex items-center gap-1">
                  <Plus size={12} /> Add Experience
                </button>
              </div>
              {formData.experience.map((exp, eIndex) => (
                <div key={exp.id} className="border border-white/[0.05] rounded-lg p-4 mb-3">
                  <p className="text-gray-400 text-xs mb-3">Experience {eIndex + 1}</p>
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <div>
                      <label className={labelClass}>Company</label>
                      <input className={inputClass} value={exp.company} onChange={(e) => handleExperienceChange(exp.id, "company", e.target.value)} placeholder="Google" />
                    </div>
                    <div>
                      <label className={labelClass}>Role</label>
                      <input className={inputClass} value={exp.role} onChange={(e) => handleExperienceChange(exp.id, "role", e.target.value)} placeholder="Software Engineer" />
                    </div>
                    <div className="col-span-2">
                      <label className={labelClass}>Duration</label>
                      <input className={inputClass} value={exp.duration} onChange={(e) => handleExperienceChange(exp.id, "duration", e.target.value)} placeholder="Jan 2023 — Present" />
                    </div>
                  </div>
                  {exp.points.map((point, i) => (
                    <div key={i} className="flex gap-2 mb-2">
                      <input
                        className={inputClass}
                        value={point}
                        onChange={(e) => handleExperiencePoint(exp.id, i, e.target.value)}
                        placeholder="• Developed microservices reducing latency by 30%"
                      />
                    </div>
                  ))}
                  <button
                    onClick={() => setFormData({
                      ...formData,
                      experience: formData.experience.map((e) =>
                        e.id === exp.id ? { ...e, points: [...e.points, ""] } : e
                      )
                    })}
                    className="text-gray-500 text-xs mt-1"
                  >
                    + Add point
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Certifications */}
          <div className={sectionClass}>
            <p className="text-white text-sm font-medium mb-3">Certifications (Optional)</p>
            {formData.certifications.map((cert, i) => (
              <input
                key={i}
                className={`${inputClass} mb-2`}
                value={cert}
                onChange={(e) => handleArrayChange("certifications", i, e.target.value)}
                placeholder="AWS Cloud Practitioner — Amazon, 2024"
              />
            ))}
            <button onClick={() => addArrayItem("certifications")} className="text-gray-500 text-xs">
              + Add certification
            </button>
          </div>

        </div>

        {/* RIGHT — Live Preview */}
        <div className="lg:sticky lg:top-4 lg:self-start">
          <p className="text-gray-500 text-xs tracking-wide mb-3">LIVE PREVIEW</p>

          <div
            ref={resumeRef}
            className="bg-white text-black p-8 rounded-xl text-sm"
            style={{ fontFamily: "Arial, sans-serif", lineHeight: "1.4" }}
          >
            {/* Header */}
            <div className="text-center border-b-2 border-gray-800 pb-3 mb-4">
              <h1 style={{ fontSize: "22px", fontWeight: "bold", margin: "0 0 4px" }}>
                {formData.name || "Your Name"}
              </h1>
              <p style={{ fontSize: "12px", color: "#444", margin: 0 }}>
                {[formData.email, formData.phone, formData.location].filter(Boolean).join(" | ")}
              </p>
              {(formData.linkedin || formData.github) && (
                <p style={{ fontSize: "12px", color: "#444", margin: "2px 0 0" }}>
                  {[formData.linkedin, formData.github].filter(Boolean).join(" | ")}
                </p>
              )}
            </div>

            {/* Objective */}
            {formData.objective && (
              <div className="mb-4">
                <h2 style={{ fontSize: "13px", fontWeight: "bold", borderBottom: "1px solid #000", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Career Objective
                </h2>
                <p style={{ fontSize: "12px", color: "#333" }}>{formData.objective}</p>
              </div>
            )}

            {/* Education */}
            <div className="mb-4">
              <h2 style={{ fontSize: "13px", fontWeight: "bold", borderBottom: "1px solid #000", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Education
              </h2>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <p style={{ fontWeight: "bold", fontSize: "12px", margin: 0 }}>{formData.college || "Your College"}</p>
                  <p style={{ fontSize: "12px", color: "#333", margin: 0 }}>{formData.degree || "Your Degree"}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: "12px", margin: 0 }}>{formData.year}</p>
                  <p style={{ fontSize: "12px", color: "#333", margin: 0 }}>{formData.cgpa}</p>
                </div>
              </div>
            </div>

            {/* Skills */}
            {formData.skills.length > 0 && (
              <div className="mb-4">
                <h2 style={{ fontSize: "13px", fontWeight: "bold", borderBottom: "1px solid #000", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Technical Skills
                </h2>
                <p style={{ fontSize: "12px", color: "#333" }}>
                  {formData.skills.join(" • ")}
                </p>
              </div>
            )}

            {/* Experience */}
            {template === "experienced" && formData.experience.some((e) => e.company) && (
              <div className="mb-4">
                <h2 style={{ fontSize: "13px", fontWeight: "bold", borderBottom: "1px solid #000", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Experience
                </h2>
                {formData.experience.map((exp) => exp.company ? (
                  <div key={exp.id} style={{ marginBottom: "8px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <p style={{ fontWeight: "bold", fontSize: "12px", margin: 0 }}>{exp.role} — {exp.company}</p>
                      <p style={{ fontSize: "12px", margin: 0 }}>{exp.duration}</p>
                    </div>
                    {exp.points.filter(Boolean).map((point, i) => (
                      <p key={i} style={{ fontSize: "12px", color: "#333", margin: "2px 0 0 8px" }}>• {point}</p>
                    ))}
                  </div>
                ) : null)}
              </div>
            )}

            {/* Projects */}
            {formData.projects.some((p) => p.name) && (
              <div className="mb-4">
                <h2 style={{ fontSize: "13px", fontWeight: "bold", borderBottom: "1px solid #000", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Projects
                </h2>
                {formData.projects.map((project) => project.name ? (
                  <div key={project.id} style={{ marginBottom: "8px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <p style={{ fontWeight: "bold", fontSize: "12px", margin: 0 }}>
                        {project.name}
                        {project.tech && <span style={{ fontWeight: "normal", color: "#555" }}> | {project.tech}</span>}
                      </p>
                      {project.link && (
                        <p style={{ fontSize: "11px", color: "#555", margin: 0 }}>{project.link}</p>
                      )}
                    </div>
                    {project.points.filter(Boolean).map((point, i) => (
                      <p key={i} style={{ fontSize: "12px", color: "#333", margin: "2px 0 0 8px" }}>• {point}</p>
                    ))}
                  </div>
                ) : null)}
              </div>
            )}

            {/* Certifications */}
            {formData.certifications.some(Boolean) && (
              <div className="mb-4">
                <h2 style={{ fontSize: "13px", fontWeight: "bold", borderBottom: "1px solid #000", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Certifications
                </h2>
                {formData.certifications.filter(Boolean).map((cert, i) => (
                  <p key={i} style={{ fontSize: "12px", color: "#333", margin: "2px 0" }}>• {cert}</p>
                ))}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default Resume;