import React from 'react';
import {
  Globe,
  Mail,
  MapPin,
  Phone,
  Linkedin,
  Github,
} from 'lucide-react';
import type { ResumeData, ResumeSettings } from '../types/resume';

interface ResumePreviewProps {
  data: ResumeData;
  settings: ResumeSettings;
  previewRef?: React.RefObject<HTMLDivElement>;
}

function formatDateRange(
  startDate: string,
  endDate: string,
  current?: boolean
): string {
  const start = startDate.trim();
  const end = current ? 'Present' : endDate.trim();
  if (start && end) return `${start} — ${end}`;
  return start || end;
}

function getContactItems(personal: ResumeData['personal']) {
  const items: Array<{ key: string; label: string; icon: React.ReactNode }> = [];
  if (personal.email.trim()) {
    items.push({
      key: 'email',
      label: personal.email.trim(),
      icon: <Mail size={12} />,
    });
  }
  if (personal.phone.trim()) {
    items.push({
      key: 'phone',
      label: personal.phone.trim(),
      icon: <Phone size={12} />,
    });
  }
  if (personal.location.trim()) {
    items.push({
      key: 'location',
      label: personal.location.trim(),
      icon: <MapPin size={12} />,
    });
  }
  if (personal.website.trim()) {
    items.push({
      key: 'website',
      label: personal.website.trim(),
      icon: <Globe size={12} />,
    });
  }
  if (personal.linkedin.trim()) {
    items.push({
      key: 'linkedin',
      label: personal.linkedin.trim(),
      icon: <Linkedin size={12} />,
    });
  }
  if (personal.github.trim()) {
    items.push({
      key: 'github',
      label: personal.github.trim(),
      icon: <Github size={12} />,
    });
  }
  return items;
}

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'CV';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({
  data,
  settings,
  previewRef,
}) => {
  const {
    personal,
    experience,
    education,
    projects,
    skills,
    certifications,
    interests,
  } = data;
  const contacts = getContactItems(personal);

  const hasAnyContent =
    Boolean(
      personal.fullName.trim() ||
        personal.jobTitle.trim() ||
        personal.summary.trim() ||
        personal.photoUrl.trim() ||
        contacts.length
    ) ||
    experience.length > 0 ||
    education.length > 0 ||
    projects.length > 0 ||
    skills.length > 0 ||
    certifications.length > 0 ||
    interests.length > 0;

  const sheetClasses = [
    'resume-sheet',
    `template-${settings.template}`,
    `paper-${settings.paperSize}`,
    `scale-${settings.fontScale}`,
  ].join(' ');

  const sheetStyle = {
    '--resume-accent': settings.accentColor,
  } as React.CSSProperties;

  if (!hasAnyContent) {
    return (
      <div ref={previewRef} className={sheetClasses} style={sheetStyle}>
        <div className="resume-empty-state">
          <h3>Your resume canvas is blank</h3>
          <p>
            Start typing in the editor on the left, or click{' '}
            <strong>Load Sample</strong> in the toolbar to preview with example
            content.
          </p>
        </div>
      </div>
    );
  }

  if (settings.template === 'executive') {
    const flatSkills = skills.flatMap((group) => group.items);
    return (
      <div ref={previewRef} className={sheetClasses} style={sheetStyle}>
        <header className="exec-header">
          <div className="exec-intro">
            <div className="exec-accent-tab" aria-hidden="true" />
            <div className="exec-intro-text">
              <h1>{personal.fullName || 'Your Name'}</h1>
              {personal.jobTitle && (
                <p className="exec-role">{personal.jobTitle}</p>
              )}
              {personal.summary && (
                <p className="exec-summary">{personal.summary}</p>
              )}
            </div>
          </div>

          <div className="exec-avatar-wrap">
            {personal.photoUrl ? (
              <img
                src={personal.photoUrl}
                alt={personal.fullName || 'Profile'}
                className="exec-avatar"
              />
            ) : (
              <div className="exec-avatar exec-avatar-fallback">
                {getInitials(personal.fullName)}
              </div>
            )}
          </div>

          {contacts.length > 0 && (
            <ul className="exec-contacts">
              {contacts.map((c) => (
                <li key={c.key}>
                  <span>{c.label}</span>
                  <span className="exec-contact-icon">{c.icon}</span>
                </li>
              ))}
            </ul>
          )}
        </header>

        <div className="exec-divider" />

        <div className="exec-columns">
          <div className="exec-left">
            {experience.length > 0 && (
              <section className="exec-section">
                <h2 className="exec-heading">Work Experience</h2>
                {experience.map((exp) => (
                  <article key={exp.id} className="exec-entry">
                    <div className="exec-entry-marker" aria-hidden="true" />
                    <div className="exec-entry-content">
                      <h3 className="exec-entry-title">{exp.role || 'Role'}</h3>
                      {exp.company && (
                        <div className="exec-entry-company">{exp.company}</div>
                      )}
                      <div className="exec-meta-row">
                        <span>
                          {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                        </span>
                        {exp.location && <span>{exp.location}</span>}
                      </div>
                      {exp.highlights.some((b) => b.trim()) && (
                        <>
                          <div className="exec-sub-label">Achievements/Tasks</div>
                          <ul className="exec-bullets">
                            {exp.highlights
                              .filter((b) => b.trim())
                              .map((bullet, idx) => (
                                <li key={idx}>{bullet}</li>
                              ))}
                          </ul>
                        </>
                      )}
                    </div>
                  </article>
                ))}
              </section>
            )}

            {projects.length > 0 && (
              <section className="exec-section">
                <h2 className="exec-heading">Projects</h2>
                {projects.map((proj) => (
                  <article key={proj.id} className="exec-entry">
                    <div className="exec-entry-marker" aria-hidden="true" />
                    <div className="exec-entry-content">
                      <h3 className="exec-entry-title">{proj.name || 'Project'}</h3>
                      {proj.techStack && (
                        <div className="exec-entry-company">{proj.techStack}</div>
                      )}
                      {proj.link && (
                        <div className="exec-meta-row">
                          <span>{proj.link}</span>
                        </div>
                      )}
                      {proj.description && (
                        <p className="entry-desc">{proj.description}</p>
                      )}
                    </div>
                  </article>
                ))}
              </section>
            )}
          </div>

          <aside className="exec-right">
            {flatSkills.length > 0 && (
              <section className="exec-section">
                <h2 className="exec-heading">Skills</h2>
                <div className="exec-skill-pills">
                  {flatSkills.map((skill, idx) => (
                    <span key={idx} className="exec-skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {education.length > 0 && (
              <section className="exec-section">
                <h2 className="exec-heading">Education</h2>
                {education.map((edu) => (
                  <article key={edu.id} className="exec-edu-item">
                    <h3 className="exec-entry-title">{edu.degree || 'Degree'}</h3>
                    <div className="exec-entry-company">
                      {[edu.institution, edu.location].filter(Boolean).join(', ')}
                    </div>
                    <div className="exec-meta-row">
                      <span>{formatDateRange(edu.startDate, edu.endDate)}</span>
                    </div>
                    {edu.details && (
                      <div className="exec-edu-details">{edu.details}</div>
                    )}
                  </article>
                ))}
              </section>
            )}

            {certifications.length > 0 && (
              <section className="exec-section">
                <h2 className="exec-heading">Achievements</h2>
                <div className="exec-achievements">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="exec-achievement-item">
                      <strong>{cert.name}</strong>
                      {(cert.issuer || cert.year) && (
                        <span>
                          {[cert.issuer, cert.year].filter(Boolean).join(' • ')}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {interests.length > 0 && (
              <section className="exec-section">
                <h2 className="exec-heading">Interests</h2>
                <div className="exec-interest-tags">
                  {interests.map((interest, idx) => (
                    <span key={idx} className="exec-interest-tag">
                      {interest}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </aside>
        </div>
      </div>
    );
  }

  if (settings.template === 'modern') {
    return (
      <div ref={previewRef} className={sheetClasses} style={sheetStyle}>
        <div className="modern-layout">
          <aside className="modern-sidebar">
            <div className="modern-identity">
              <h1>{personal.fullName || 'Your Name'}</h1>
              {personal.jobTitle && (
                <p className="modern-title">{personal.jobTitle}</p>
              )}
            </div>

            {contacts.length > 0 && (
              <section className="modern-side-section">
                <h2>Contact</h2>
                <ul className="modern-contact-list">
                  {contacts.map((c) => (
                    <li key={c.key}>
                      <span className="contact-icon">{c.icon}</span>
                      <span>{c.label}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {skills.length > 0 && (
              <section className="modern-side-section">
                <h2>Skills</h2>
                <div className="modern-skill-groups">
                  {skills.map((group) => (
                    <div key={group.id} className="modern-skill-group">
                      {group.category && <h3>{group.category}</h3>}
                      <div className="skill-pills">
                        {group.items.map((item, idx) => (
                          <span key={`${group.id}-${idx}`} className="skill-pill">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {certifications.length > 0 && (
              <section className="modern-side-section">
                <h2>Certifications</h2>
                <ul className="modern-cert-list">
                  {certifications.map((cert) => (
                    <li key={cert.id}>
                      <strong>{cert.name}</strong>
                      {(cert.issuer || cert.year) && (
                        <span>
                          {[cert.issuer, cert.year].filter(Boolean).join(' • ')}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>

          <main className="modern-main">
            {personal.summary && (
              <section className="resume-section">
                <h2 className="section-heading">Profile</h2>
                <p className="summary-text">{personal.summary}</p>
              </section>
            )}

            {experience.length > 0 && (
              <section className="resume-section">
                <h2 className="section-heading">Experience</h2>
                {experience.map((exp) => (
                  <article key={exp.id} className="entry-block">
                    <div className="entry-header">
                      <div>
                        <h3 className="entry-title">{exp.role || 'Role'}</h3>
                        <div className="entry-subtitle">
                          {[exp.company, exp.location]
                            .filter(Boolean)
                            .join(' • ')}
                        </div>
                      </div>
                      <span className="entry-date">
                        {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                      </span>
                    </div>
                    {exp.highlights.length > 0 && (
                      <ul className="entry-bullets">
                        {exp.highlights
                          .filter((b) => b.trim())
                          .map((bullet, idx) => (
                            <li key={idx}>{bullet}</li>
                          ))}
                      </ul>
                    )}
                  </article>
                ))}
              </section>
            )}

            {projects.length > 0 && (
              <section className="resume-section">
                <h2 className="section-heading">Projects</h2>
                {projects.map((proj) => (
                  <article key={proj.id} className="entry-block">
                    <div className="entry-header">
                      <div>
                        <h3 className="entry-title">{proj.name || 'Project'}</h3>
                        {proj.techStack && (
                          <div className="entry-subtitle">{proj.techStack}</div>
                        )}
                      </div>
                      {proj.link && (
                        <span className="entry-date">{proj.link}</span>
                      )}
                    </div>
                    {proj.description && (
                      <p className="entry-desc">{proj.description}</p>
                    )}
                  </article>
                ))}
              </section>
            )}

            {education.length > 0 && (
              <section className="resume-section">
                <h2 className="section-heading">Education</h2>
                {education.map((edu) => (
                  <article key={edu.id} className="entry-block">
                    <div className="entry-header">
                      <div>
                        <h3 className="entry-title">
                          {edu.degree || 'Degree'}
                        </h3>
                        <div className="entry-subtitle">
                          {[edu.institution, edu.location]
                            .filter(Boolean)
                            .join(' • ')}
                        </div>
                      </div>
                      <span className="entry-date">
                        {formatDateRange(edu.startDate, edu.endDate)}
                      </span>
                    </div>
                    {edu.details && (
                      <p className="entry-desc">{edu.details}</p>
                    )}
                  </article>
                ))}
              </section>
            )}
          </main>
        </div>
      </div>
    );
  }

  if (settings.template === 'minimal') {
    return (
      <div ref={previewRef} className={sheetClasses} style={sheetStyle}>
        <header className="minimal-header">
          <div>
            <h1>{personal.fullName || 'Your Name'}</h1>
            {personal.jobTitle && (
              <p className="minimal-role">{personal.jobTitle}</p>
            )}
          </div>
          {contacts.length > 0 && (
            <div className="minimal-contacts">
              {contacts.map((c) => (
                <span key={c.key}>{c.label}</span>
              ))}
            </div>
          )}
        </header>

        <div className="minimal-body">
          {personal.summary && (
            <div className="minimal-row">
              <div className="minimal-label">About</div>
              <div className="minimal-content">
                <p className="summary-text">{personal.summary}</p>
              </div>
            </div>
          )}

          {experience.length > 0 && (
            <div className="minimal-row">
              <div className="minimal-label">Experience</div>
              <div className="minimal-content">
                {experience.map((exp) => (
                  <article key={exp.id} className="entry-block">
                    <div className="entry-header">
                      <div>
                        <h3 className="entry-title">{exp.role || 'Role'}</h3>
                        <div className="entry-subtitle">
                          {[exp.company, exp.location]
                            .filter(Boolean)
                            .join(' — ')}
                        </div>
                      </div>
                      <span className="entry-date">
                        {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                      </span>
                    </div>
                    {exp.highlights.length > 0 && (
                      <ul className="entry-bullets">
                        {exp.highlights
                          .filter((b) => b.trim())
                          .map((bullet, idx) => (
                            <li key={idx}>{bullet}</li>
                          ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}

          {projects.length > 0 && (
            <div className="minimal-row">
              <div className="minimal-label">Projects</div>
              <div className="minimal-content">
                {projects.map((proj) => (
                  <article key={proj.id} className="entry-block">
                    <div className="entry-header">
                      <div>
                        <h3 className="entry-title">{proj.name || 'Project'}</h3>
                        {proj.techStack && (
                          <div className="entry-subtitle">{proj.techStack}</div>
                        )}
                      </div>
                      {proj.link && (
                        <span className="entry-date">{proj.link}</span>
                      )}
                    </div>
                    {proj.description && (
                      <p className="entry-desc">{proj.description}</p>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}

          {education.length > 0 && (
            <div className="minimal-row">
              <div className="minimal-label">Education</div>
              <div className="minimal-content">
                {education.map((edu) => (
                  <article key={edu.id} className="entry-block">
                    <div className="entry-header">
                      <div>
                        <h3 className="entry-title">{edu.degree || 'Degree'}</h3>
                        <div className="entry-subtitle">
                          {[edu.institution, edu.location]
                            .filter(Boolean)
                            .join(' — ')}
                        </div>
                      </div>
                      <span className="entry-date">
                        {formatDateRange(edu.startDate, edu.endDate)}
                      </span>
                    </div>
                    {edu.details && <p className="entry-desc">{edu.details}</p>}
                  </article>
                ))}
              </div>
            </div>
          )}

          {skills.length > 0 && (
            <div className="minimal-row">
              <div className="minimal-label">Skills</div>
              <div className="minimal-content">
                <div className="inline-skill-list">
                  {skills.map((group) => (
                    <div key={group.id} className="inline-skill-row">
                      {group.category && <strong>{group.category}: </strong>}
                      <span>{group.items.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {certifications.length > 0 && (
            <div className="minimal-row">
              <div className="minimal-label">Awards</div>
              <div className="minimal-content">
                <div className="inline-skill-list">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="inline-skill-row">
                      <strong>{cert.name}</strong>
                      {(cert.issuer || cert.year) && (
                        <span>
                          {' — '}
                          {[cert.issuer, cert.year].filter(Boolean).join(', ')}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Shared single-column layout for 'classic' and 'tech'
  return (
    <div ref={previewRef} className={sheetClasses} style={sheetStyle}>
      <header className="single-header">
        <h1>{personal.fullName || 'Your Name'}</h1>
        {personal.jobTitle && (
          <p className="single-role">{personal.jobTitle}</p>
        )}
        {contacts.length > 0 && (
          <div className="single-contacts">
            {contacts.map((c) => (
              <span key={c.key} className="single-contact-item">
                {settings.template === 'tech' && (
                  <span className="contact-icon">{c.icon}</span>
                )}
                <span>{c.label}</span>
              </span>
            ))}
          </div>
        )}
      </header>

      {personal.summary && (
        <section className="resume-section">
          <h2 className="section-heading">Summary</h2>
          <p className="summary-text">{personal.summary}</p>
        </section>
      )}

      {settings.template === 'tech' && skills.length > 0 && (
        <section className="resume-section">
          <h2 className="section-heading">Technical Skills</h2>
          <div className="inline-skill-list">
            {skills.map((group) => (
              <div key={group.id} className="inline-skill-row">
                {group.category && <strong>{group.category}: </strong>}
                <span>{group.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {experience.length > 0 && (
        <section className="resume-section">
          <h2 className="section-heading">Experience</h2>
          {experience.map((exp) => (
            <article key={exp.id} className="entry-block">
              <div className="entry-header">
                <div>
                  <h3 className="entry-title">{exp.role || 'Role'}</h3>
                  <div className="entry-subtitle">
                    {[exp.company, exp.location].filter(Boolean).join(' • ')}
                  </div>
                </div>
                <span className="entry-date">
                  {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                </span>
              </div>
              {exp.highlights.length > 0 && (
                <ul className="entry-bullets">
                  {exp.highlights
                    .filter((b) => b.trim())
                    .map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                </ul>
              )}
            </article>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section className="resume-section">
          <h2 className="section-heading">Projects</h2>
          {projects.map((proj) => (
            <article key={proj.id} className="entry-block">
              <div className="entry-header">
                <div>
                  <h3 className="entry-title">{proj.name || 'Project'}</h3>
                  {proj.techStack && (
                    <div className="entry-subtitle">{proj.techStack}</div>
                  )}
                </div>
                {proj.link && <span className="entry-date">{proj.link}</span>}
              </div>
              {proj.description && (
                <p className="entry-desc">{proj.description}</p>
              )}
            </article>
          ))}
        </section>
      )}

      {education.length > 0 && (
        <section className="resume-section">
          <h2 className="section-heading">Education</h2>
          {education.map((edu) => (
            <article key={edu.id} className="entry-block">
              <div className="entry-header">
                <div>
                  <h3 className="entry-title">{edu.degree || 'Degree'}</h3>
                  <div className="entry-subtitle">
                    {[edu.institution, edu.location]
                      .filter(Boolean)
                      .join(' • ')}
                  </div>
                </div>
                <span className="entry-date">
                  {formatDateRange(edu.startDate, edu.endDate)}
                </span>
              </div>
              {edu.details && <p className="entry-desc">{edu.details}</p>}
            </article>
          ))}
        </section>
      )}

      {settings.template === 'classic' && skills.length > 0 && (
        <section className="resume-section">
          <h2 className="section-heading">Skills</h2>
          <div className="inline-skill-list">
            {skills.map((group) => (
              <div key={group.id} className="inline-skill-row">
                {group.category && <strong>{group.category}: </strong>}
                <span>{group.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {certifications.length > 0 && (
        <section className="resume-section">
          <h2 className="section-heading">Certifications</h2>
          <div className="inline-skill-list">
            {certifications.map((cert) => (
              <div key={cert.id} className="inline-skill-row">
                <strong>{cert.name}</strong>
                {(cert.issuer || cert.year) && (
                  <span>
                    {' — '}
                    {[cert.issuer, cert.year].filter(Boolean).join(', ')}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
