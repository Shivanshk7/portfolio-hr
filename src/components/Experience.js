import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Human Resources Manager",
    company: "EStreet",
    date: "May 2025 - Present",
    location: "Chandigarh, India",
    description:
      "Leading HR operations and aligning talent strategies with company goals. Focusing on leadership hiring and employee engagement.",
  },
  {
    title: "Talent Acquisition Specialist",
    company: "SkillKart",
    date: "Feb 2025 - May 2025",
    location: "Ludhiana, Punjab",
    description:
      "Handled end-to-end recruitment, talent sourcing, and onboarding initiatives for cross-functional roles.",
  },
  {
    title: "Research Intern",
    company: "Haryana Dairy Development Co-op. Federation Ltd.",
    date: "May 2024 - Jul 2024",
    location: "Kurukshetra, Haryana",
    description:
      "Conducted HR process audits and workforce satisfaction studies to recommend people-centric improvements.",
  },
  {
    title: "Freelance Designer",
    company: "Self-employed",
    date: "Jan 2022 - Jul 2023",
    location: "Haryana, India",
    description:
      "Created brand visuals and campaigns for small businesses, focusing on creative storytelling and digital presence.",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      style={{
        position: "relative",
        padding: "100px 20px",
        background: "linear-gradient(135deg, #f8f6f2 0%, #f3efe9 100%)",
        color: "#2f2b27",
        overflow: "hidden",
      }}
    >
      {/* Decorative Line Glow */}
      <motion.div
        initial={{ height: 0 }}
        whileInView={{ height: "100%" }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1.2 }}
        className="timeline-line"
      ></motion.div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="experience-title"
      >
        Experience
      </motion.h2>

      {/* Timeline Container */}
      <div className="timeline-container">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
          >
            {/* Timeline Dot */}
            <motion.div
              className="timeline-dot"
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(181,155,120,0.4)",
                  "0 0 0 8px rgba(181,155,120,0)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            ></motion.div>

            {/* Card */}
            <motion.div
              className="experience-card"
              whileHover={{
                scale: 1.03,
                boxShadow: "0 15px 40px rgba(181,155,120,0.25)",
              }}
              transition={{ duration: 0.4 }}
            >
              <h3>{exp.title}</h3>
              <h4>{exp.company}</h4>
              <p>{exp.description}</p>
              <div className="meta">
                {exp.date} • {exp.location}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Responsive Styles */}
      <style>
        {`
          .experience-title {
            font-family: Merriweather, serif;
            font-size: 32px;
            text-align: center;
            margin-bottom: 60px;
          }

          .timeline-container {
            max-width: 1000px;
            margin: 0 auto;
            position: relative;
            display: flex;
            flex-direction: column;
            gap: 60px;
          }

          .timeline-line {
            position: absolute;
            left: 50%;
            top: 0;
            width: 3px;
            background: linear-gradient(180deg, rgba(181,155,120,0) 0%, rgba(181,155,120,0.8) 50%, rgba(181,155,120,0) 100%);
            transform: translateX(-50%);
            z-index: 0;
          }

          .timeline-item {
            display: flex;
            align-items: flex-start;
            position: relative;
          }

          .timeline-item.left {
            justify-content: flex-start;
          }

          .timeline-item.right {
            justify-content: flex-end;
          }

          .timeline-dot {
            width: 18px;
            height: 18px;
            background-color: #b59b78;
            border-radius: 50%;
            position: absolute;
            left: calc(50% - 9px);
            top: 20px;
            z-index: 3;
          }

          .experience-card {
            background: #fff;
            padding: 30px;
            border-radius: 16px;
            width: 440px;
            box-shadow: 0 8px 25px rgba(31,27,24,0.06);
            border-left: 4px solid #b59b78;
            position: relative;
            transition: all 0.3s ease;
          }

          .timeline-item.left .experience-card {
            margin-left: calc(50% + 30px);
          }

          .timeline-item.right .experience-card {
            margin-right: calc(50% + 30px);
          }

          .experience-card h3 {
            margin: 0 0 6px 0;
            font-family: Merriweather, serif;
            font-size: 20px;
          }

          .experience-card h4 {
            margin: 0 0 10px 0;
            color: #7b6f63;
            font-weight: 600;
            font-size: 16px;
          }

          .experience-card p {
            color: #6b5e52;
            font-size: 15px;
            line-height: 1.7;
            margin-bottom: 14px;
          }

          .meta {
            font-size: 14px;
            color: #a39383;
            font-weight: 500;
          }

          /* ✅ Tablet */
          @media (max-width: 1024px) {
            .experience-card {
              width: 360px;
            }
          }

          /* ✅ Mobile (Fully Centered Vertical Timeline) */
          @media (max-width: 768px) {
            .timeline-line {
              left: 24px;
              transform: none;
            }

            .timeline-dot {
              left: 15px;
            }

            .timeline-item {
              justify-content: flex-start !important;
            }

            .timeline-item.left .experience-card,
            .timeline-item.right .experience-card {
              width: 100%;
              margin: 0 0 0 50px;
            }

            .experience-card {
              padding: 22px;
              border-left: 3px solid #b59b78;
              border-radius: 14px;
            }

            .experience-title {
              font-size: 26px;
              margin-bottom: 40px;
            }
          }

          /* ✅ Small Phones */
          @media (max-width: 480px) {
            .timeline-container {
              gap: 40px;
            }

            .experience-card {
              padding: 18px;
              font-size: 14px;
            }

            .experience-card h3 {
              font-size: 18px;
            }

            .experience-card h4 {
              font-size: 15px;
            }

            .experience-card p {
              font-size: 14px;
              line-height: 1.6;
            }

            .timeline-line {
              left: 18px;
              width: 2px;
            }

            .timeline-dot {
              width: 14px;
              height: 14px;
              left: 12px;
            }
          }
        `}
      </style>
    </section>
  );
};

export default Experience;
