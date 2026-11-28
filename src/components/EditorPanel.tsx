import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Award,
  Plus,
  Trash2,
  User,
  Wrench,
} from "lucide-react";
import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  PersonalInfo,
  ProjectItem,
  ResumeData,
  SkillGroup,
} from "../types/resume";

interface EditorPanelProps {
  data: ResumeData;
  onChange: (next: ResumeData) => void;
}

type SectionTab =
  | "personal"
  | "experience"
  | "education"
  | "projects"
  | "skills"
  | "certifications";

const TABS: Array<{ id: SectionTab; label: string; icon: React.ReactNode }> = [
  { id: "personal", label: "Personal", icon: <User size={15} /> },
  { id: "experience", label: "Experience", icon: <Briefcase size={15} /> },
  { id: "education", label: "Education", icon: <GraduationCap size={15} /> },
  { id: "projects", label: "Projects", icon: <FolderGit2 size={15} /> },
  { id: "skills", label: "Skills", icon: <Wrench size={15} /> },
  { id: "certifications", label: "Certs", icon: <Award size={15} /> },
];

function uid(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function moveItem<T>(list: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  [copy[index], copy[target]] = [copy[target], copy[index]];
  return copy;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({ data, onChange }) => {
  const [activeTab, setActiveTab] = useState<SectionTab>("personal");

  const updatePersonal = <K extends keyof PersonalInfo>(
    key: K,
    value: PersonalInfo[K],
  ) => {
    onChange({
      ...data,
      personal: { ...data.personal, [key]: value },
    });
  };

  const updateList = <K extends Exclude<keyof ResumeData, "personal">>(
    key: K,
    nextList: ResumeData[K],
  ) => {
    onChange({ ...data, [key]: nextList });
  };

  const addExperience = () => {
    const next: ExperienceItem = {
      id: uid("exp"),
      role: "",
      company: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      highlights: [""],
    };
    updateList("experience", [next, ...data.experience]);
  };

  const addEducation = () => {
    const next: EducationItem = {
      id: uid("edu"),
      degree: "",
      institution: "",
      location: "",
      startDate: "",
      endDate: "",
      details: "",
    };
    updateList("education", [next, ...data.education]);
  };

  const addProject = () => {
    const next: ProjectItem = {
      id: uid("proj"),
      name: "",
      link: "",
      techStack: "",
      description: "",
    };
    updateList("projects", [next, ...data.projects]);
  };

  const addSkillGroup = () => {
    const next: SkillGroup = {
      id: uid("skill"),
      category: "",
      items: [],
    };
    updateList("skills", [...data.skills, next]);
  };

  const addCertification = () => {
    const next: CertificationItem = {
      id: uid("cert"),
      name: "",
      issuer: "",
      year: "",
    };
    updateList("certifications", [...data.certifications, next]);
  };

  return (
    <div className="editor-shell">
      <nav className="editor-tabs" aria-label="Resume sections">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`editor-tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      <div className="editor-body">
        {activeTab === "personal" && (
          <div className="form-grid">
            <div className="field">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                type="text"
                placeholder="e.g. Ayush Srivastava"
                value={data.personal.fullName}
                onChange={(e) => updatePersonal("fullName", e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="jobTitle">Headline / Role</label>
              <input
                id="jobTitle"
                type="text"
                placeholder="e.g. Senior Full-Stack Engineer"
                value={data.personal.jobTitle}
                onChange={(e) => updatePersonal("jobTitle", e.target.value)}
              />
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={data.personal.email}
                  onChange={(e) => updatePersonal("email", e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  type="text"
                  placeholder="+91 98765 43210"
                  value={data.personal.phone}
                  onChange={(e) => updatePersonal("phone", e.target.value)}
                />
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="location">Location</label>
                <input
                  id="location"
                  type="text"
                  placeholder="City, Country"
                  value={data.personal.location}
                  onChange={(e) => updatePersonal("location", e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="website">Website / Portfolio</label>
                <input
                  id="website"
                  type="text"
                  placeholder="yourportfolio.dev"
                  value={data.personal.website}
                  onChange={(e) => updatePersonal("website", e.target.value)}
                />
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="linkedin">LinkedIn</label>
                <input
                  id="linkedin"
                  type="text"
                  placeholder="linkedin.com/in/username"
                  value={data.personal.linkedin}
                  onChange={(e) => updatePersonal("linkedin", e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="github">GitHub</label>
                <input
                  id="github"
                  type="text"
                  placeholder="github.com/username"
                  value={data.personal.github}
                  onChange={(e) => updatePersonal("github", e.target.value)}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="summary">Professional Summary</label>
              <textarea
                id="summary"
                rows={4}
                placeholder="Briefly describe your experience, strengths, and focus areas..."
                value={data.personal.summary}
                onChange={(e) => updatePersonal("summary", e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="photoUpload">
                Profile Photo (optional — used in Executive Photo template)
              </label>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  flexWrap: "wrap",
                }}
              >
                <input
                  id="photoUpload"
                  type="file"
                  accept="image/*"
                  style={{ flex: 1 }}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      if (typeof reader.result === "string") {
                        updatePersonal("photoUrl", reader.result);
                      }
                    };
                    reader.readAsDataURL(file);
                    e.target.value = "";
                  }}
                />
                {data.personal.photoUrl && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => updatePersonal("photoUrl", "")}
                  >
                    Remove Photo
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "experience" && (
          <div className="section-editor">
            <div className="section-editor-bar">
              <span>{data.experience.length} role(s)</span>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={addExperience}
              >
                <Plus size={14} /> Add Experience
              </button>
            </div>

            {data.experience.length === 0 && (
              <p className="empty-hint">
                No work experience added yet. Click{" "}
                <strong>Add Experience</strong> above.
              </p>
            )}

            {data.experience.map((exp, index) => (
              <div key={exp.id} className="item-card">
                <div className="item-card-header">
                  <strong>{exp.role || `Experience #${index + 1}`}</strong>
                  <div className="item-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      title="Move up"
                      disabled={index === 0}
                      onClick={() =>
                        updateList(
                          "experience",
                          moveItem(data.experience, index, -1),
                        )
                      }
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      title="Move down"
                      disabled={index === data.experience.length - 1}
                      onClick={() =>
                        updateList(
                          "experience",
                          moveItem(data.experience, index, 1),
                        )
                      }
                    >
                      <ArrowDown size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn danger"
                      title="Remove"
                      onClick={() =>
                        updateList(
                          "experience",
                          data.experience.filter((item) => item.id !== exp.id),
                        )
                      }
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="field-row">
                    <div className="field">
                      <label>Job Title</label>
                      <input
                        type="text"
                        placeholder="Software Engineer"
                        value={exp.role}
                        onChange={(e) => {
                          const next = [...data.experience];
                          next[index] = { ...exp, role: e.target.value };
                          updateList("experience", next);
                        }}
                      />
                    </div>
                    <div className="field">
                      <label>Company</label>
                      <input
                        type="text"
                        placeholder="Company Name"
                        value={exp.company}
                        onChange={(e) => {
                          const next = [...data.experience];
                          next[index] = { ...exp, company: e.target.value };
                          updateList("experience", next);
                        }}
                      />
                    </div>
                  </div>

                  <div className="field-row-3">
                    <div className="field">
                      <label>Location</label>
                      <input
                        type="text"
                        placeholder="Remote / City"
                        value={exp.location}
                        onChange={(e) => {
                          const next = [...data.experience];
                          next[index] = { ...exp, location: e.target.value };
                          updateList("experience", next);
                        }}
                      />
                    </div>
                    <div className="field">
                      <label>Start Date</label>
                      <input
                        type="text"
                        placeholder="Jan 2023"
                        value={exp.startDate}
                        onChange={(e) => {
                          const next = [...data.experience];
                          next[index] = { ...exp, startDate: e.target.value };
                          updateList("experience", next);
                        }}
                      />
                    </div>
                    <div className="field">
                      <label>End Date</label>
                      <input
                        type="text"
                        placeholder={exp.current ? "Present" : "Dec 2024"}
                        disabled={exp.current}
                        value={exp.current ? "" : exp.endDate}
                        onChange={(e) => {
                          const next = [...data.experience];
                          next[index] = { ...exp, endDate: e.target.value };
                          updateList("experience", next);
                        }}
                      />
                    </div>
                  </div>

                  <label className="checkbox-row">
                    <input
                      type="checkbox"
                      checked={exp.current}
                      onChange={(e) => {
                        const next = [...data.experience];
                        next[index] = { ...exp, current: e.target.checked };
                        updateList("experience", next);
                      }}
                    />
                    <span>I currently work here</span>
                  </label>

                  <div className="field">
                    <label>Key Achievements (one bullet per line)</label>
                    <textarea
                      rows={4}
                      placeholder="Built feature X reducing latency by 30%..."
                      value={exp.highlights.join("\n")}
                      onChange={(e) => {
                        const next = [...data.experience];
                        next[index] = {
                          ...exp,
                          highlights: e.target.value.split("\n"),
                        };
                        updateList("experience", next);
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "education" && (
          <div className="section-editor">
            <div className="section-editor-bar">
              <span>{data.education.length} entry(s)</span>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={addEducation}
              >
                <Plus size={14} /> Add Education
              </button>
            </div>

            {data.education.length === 0 && (
              <p className="empty-hint">
                No education added yet. Click <strong>Add Education</strong>{" "}
                above.
              </p>
            )}

            {data.education.map((edu, index) => (
              <div key={edu.id} className="item-card">
                <div className="item-card-header">
                  <strong>{edu.degree || `Education #${index + 1}`}</strong>
                  <div className="item-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      disabled={index === 0}
                      onClick={() =>
                        updateList(
                          "education",
                          moveItem(data.education, index, -1),
                        )
                      }
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      disabled={index === data.education.length - 1}
                      onClick={() =>
                        updateList(
                          "education",
                          moveItem(data.education, index, 1),
                        )
                      }
                    >
                      <ArrowDown size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn danger"
                      onClick={() =>
                        updateList(
                          "education",
                          data.education.filter((item) => item.id !== edu.id),
                        )
                      }
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="field">
                    <label>Degree / Program</label>
                    <input
                      type="text"
                      placeholder="B.Tech in Computer Science"
                      value={edu.degree}
                      onChange={(e) => {
                        const next = [...data.education];
                        next[index] = { ...edu, degree: e.target.value };
                        updateList("education", next);
                      }}
                    />
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label>School / University</label>
                      <input
                        type="text"
                        placeholder="University Name"
                        value={edu.institution}
                        onChange={(e) => {
                          const next = [...data.education];
                          next[index] = { ...edu, institution: e.target.value };
                          updateList("education", next);
                        }}
                      />
                    </div>
                    <div className="field">
                      <label>Location</label>
                      <input
                        type="text"
                        placeholder="City"
                        value={edu.location}
                        onChange={(e) => {
                          const next = [...data.education];
                          next[index] = { ...edu, location: e.target.value };
                          updateList("education", next);
                        }}
                      />
                    </div>
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label>Start Year</label>
                      <input
                        type="text"
                        placeholder="2018"
                        value={edu.startDate}
                        onChange={(e) => {
                          const next = [...data.education];
                          next[index] = { ...edu, startDate: e.target.value };
                          updateList("education", next);
                        }}
                      />
                    </div>
                    <div className="field">
                      <label>End Year</label>
                      <input
                        type="text"
                        placeholder="2022"
                        value={edu.endDate}
                        onChange={(e) => {
                          const next = [...data.education];
                          next[index] = { ...edu, endDate: e.target.value };
                          updateList("education", next);
                        }}
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label>Details / GPA / Honors</label>
                    <input
                      type="text"
                      placeholder="CGPA: 8.9/10 • Dean's List"
                      value={edu.details}
                      onChange={(e) => {
                        const next = [...data.education];
                        next[index] = { ...edu, details: e.target.value };
                        updateList("education", next);
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "projects" && (
          <div className="section-editor">
            <div className="section-editor-bar">
              <span>{data.projects.length} project(s)</span>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={addProject}
              >
                <Plus size={14} /> Add Project
              </button>
            </div>

            {data.projects.length === 0 && (
              <p className="empty-hint">
                No projects added yet. Click <strong>Add Project</strong> above.
              </p>
            )}

            {data.projects.map((proj, index) => (
              <div key={proj.id} className="item-card">
                <div className="item-card-header">
                  <strong>{proj.name || `Project #${index + 1}`}</strong>
                  <div className="item-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      disabled={index === 0}
                      onClick={() =>
                        updateList(
                          "projects",
                          moveItem(data.projects, index, -1),
                        )
                      }
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      disabled={index === data.projects.length - 1}
                      onClick={() =>
                        updateList(
                          "projects",
                          moveItem(data.projects, index, 1),
                        )
                      }
                    >
                      <ArrowDown size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn danger"
                      onClick={() =>
                        updateList(
                          "projects",
                          data.projects.filter((item) => item.id !== proj.id),
                        )
                      }
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="field-row">
                    <div className="field">
                      <label>Project Name</label>
                      <input
                        type="text"
                        placeholder="Open Source Tool"
                        value={proj.name}
                        onChange={(e) => {
                          const next = [...data.projects];
                          next[index] = { ...proj, name: e.target.value };
                          updateList("projects", next);
                        }}
                      />
                    </div>
                    <div className="field">
                      <label>Link (optional)</label>
                      <input
                        type="text"
                        placeholder="github.com/user/repo"
                        value={proj.link}
                        onChange={(e) => {
                          const next = [...data.projects];
                          next[index] = { ...proj, link: e.target.value };
                          updateList("projects", next);
                        }}
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label>Tech Stack</label>
                    <input
                      type="text"
                      placeholder="React, TypeScript, Node.js"
                      value={proj.techStack}
                      onChange={(e) => {
                        const next = [...data.projects];
                        next[index] = { ...proj, techStack: e.target.value };
                        updateList("projects", next);
                      }}
                    />
                  </div>
                  <div className="field">
                    <label>Description</label>
                    <textarea
                      rows={3}
                      placeholder="What does it solve and what impact did it have?"
                      value={proj.description}
                      onChange={(e) => {
                        const next = [...data.projects];
                        next[index] = { ...proj, description: e.target.value };
                        updateList("projects", next);
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "skills" && (
          <div className="section-editor">
            <div className="section-editor-bar">
              <span>{data.skills.length} skill group(s)</span>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={addSkillGroup}
              >
                <Plus size={14} /> Add Skill Group
              </button>
            </div>

            {data.skills.length === 0 && (
              <p className="empty-hint">
                No skill groups added yet. Click{" "}
                <strong>Add Skill Group</strong> above.
              </p>
            )}

            {data.skills.map((group, index) => (
              <div key={group.id} className="item-card">
                <div className="item-card-header">
                  <strong>
                    {group.category || `Skill Group #${index + 1}`}
                  </strong>
                  <button
                    type="button"
                    className="icon-btn danger"
                    onClick={() =>
                      updateList(
                        "skills",
                        data.skills.filter((item) => item.id !== group.id),
                      )
                    }
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div className="form-grid">
                  <div className="field">
                    <label>Category Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Languages & Frameworks"
                      value={group.category}
                      onChange={(e) => {
                        const next = [...data.skills];
                        next[index] = { ...group, category: e.target.value };
                        updateList("skills", next);
                      }}
                    />
                  </div>
                  <div className="field">
                    <label>Skills (comma-separated)</label>
                    <input
                      type="text"
                      placeholder="TypeScript, React, Node.js, PostgreSQL"
                      value={group.items.join(", ")}
                      onChange={(e) => {
                        const next = [...data.skills];
                        next[index] = {
                          ...group,
                          items: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        };
                        updateList("skills", next);
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "certifications" && (
          <div className="section-editor">
            <div className="section-editor-bar">
              <span>{data.certifications.length} item(s)</span>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={addCertification}
              >
                <Plus size={14} /> Add Certification
              </button>
            </div>

            {data.certifications.length === 0 && (
              <p className="empty-hint">
                Optional: add certifications, licenses, or awards.
              </p>
            )}

            {data.certifications.map((cert, index) => (
              <div key={cert.id} className="item-card">
                <div className="item-card-header">
                  <strong>{cert.name || `Certification #${index + 1}`}</strong>
                  <button
                    type="button"
                    className="icon-btn danger"
                    onClick={() =>
                      updateList(
                        "certifications",
                        data.certifications.filter(
                          (item) => item.id !== cert.id,
                        ),
                      )
                    }
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div className="form-grid">
                  <div className="field">
                    <label>Certification / Award</label>
                    <input
                      type="text"
                      placeholder="AWS Certified Developer"
                      value={cert.name}
                      onChange={(e) => {
                        const next = [...data.certifications];
                        next[index] = { ...cert, name: e.target.value };
                        updateList("certifications", next);
                      }}
                    />
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label>Issuer</label>
                      <input
                        type="text"
                        placeholder="Amazon Web Services"
                        value={cert.issuer}
                        onChange={(e) => {
                          const next = [...data.certifications];
                          next[index] = { ...cert, issuer: e.target.value };
                          updateList("certifications", next);
                        }}
                      />
                    </div>
                    <div className="field">
                      <label>Year</label>
                      <input
                        type="text"
                        placeholder="2024"
                        value={cert.year}
                        onChange={(e) => {
                          const next = [...data.certifications];
                          next[index] = { ...cert, year: e.target.value };
                          updateList("certifications", next);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="item-card">
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="interestsInput">
                    Interests (comma-separated)
                  </label>
                  <input
                    id="interestsInput"
                    type="text"
                    placeholder="Sketching, Learning New Things, Open Source"
                    value={data.interests.join(", ")}
                    onChange={(e) =>
                      updateList(
                        "interests",
                        e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      )
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
