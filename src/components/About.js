import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "100px 20px",
        background:
          "linear-gradient(135deg, #f9f7f3 0%, #f6f2ee 60%, #f8f4ef 100%)",
        color: "#2f2b27",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Decorative circular golden glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 0.15, scale: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1.2 }}
        style={{
          position: "absolute",
          width: "550px",
          height: "550px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(181,155,120,0.3) 0%, transparent 70%)",
          top: "-100px",
          right: "-150px",
          zIndex: 0,
        }}
      ></motion.div>

      {/* Main layout wrapper */}
      <div className="about-container">
        {/* Left Side: Text */}
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="about-heading"
          >
            About Me
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="about-line"
          ></motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="about-p"
          >
            As an HR professional, I believe in{" "}
            <strong>building cultures</strong> that inspire growth, empathy, and
            excellence. My focus lies in connecting human aspirations with
            organizational vision — enabling people to thrive while contributing
            meaningfully to business success.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="about-p secondary"
          >
            With experience in <strong>talent acquisition</strong>,{" "}
            <strong>employee engagement</strong>, and{" "}
            <strong>research initiatives</strong>, I aim to create workplaces
            where performance meets purpose — and every individual feels valued,
            heard, and empowered.
          </motion.p>

          <motion.blockquote
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="about-quote"
          >
            “People are not resources — they are the very reason organizations
            exist.”
          </motion.blockquote>
        </motion.div>

        {/* Right Side: Animated HR circle */}
        <motion.div
          className="about-circle-container"
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
              boxShadow: [
                "0 8px 30px rgba(181,155,120,0.25)",
                "0 12px 40px rgba(181,155,120,0.3)",
                "0 8px 30px rgba(181,155,120,0.25)",
              ],
            }}
            transition={{
              repeat: Infinity,
              duration: 6,
              ease: "easeInOut",
            }}
            className="about-circle"
          >
            <motion.span
              animate={{ opacity: [1, 0.8, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="about-circle-text"
            >
              HR
            </motion.span>
          </motion.div>
        </motion.div>
      </div>

      {/* Responsive styles */}
      <style>
        {`
          .about-container {
            max-width: 1100px;
            display: grid;
            grid-template-columns: 1.1fr 0.9fr;
            align-items: center;
            gap: 60px;
            z-index: 2;
          }

          .about-heading {
            font-family: Merriweather, serif;
            font-size: 32px;
            color: #2f2b27;
            margin-bottom: 12px;
          }

          .about-line {
            height: 2px;
            background: #b59b78;
            border-radius: 2px;
            width: 80px;
            margin-bottom: 24px;
          }

          .about-p {
            font-family: Inter, sans-serif;
            font-size: 17px;
            color: #6b5e52;
            line-height: 1.8;
            max-width: 600px;
            margin-bottom: 18px;
          }

          .about-p.secondary {
            color: #7b6f63;
          }

          .about-quote {
            margin-top: 40px;
            font-family: Merriweather, serif;
            font-style: italic;
            font-size: 20px;
            color: #b59b78;
            border-left: 3px solid #b59b78;
            padding-left: 18px;
            line-height: 1.6;
            max-width: 580px;
          }

          .about-circle-container {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .about-circle {
            width: 300px;
            height: 300px;
            border-radius: 50%;
            background: linear-gradient(145deg, #fff9f0 0%, #e8e0d3 100%);
            border: 6px solid #f8f5f0;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .about-circle-text {
            font-family: Merriweather, serif;
            color: #b59b78;
            font-size: 90px;
            font-weight: 700;
          }

          /* ✅ Tablet */
          @media (max-width: 1024px) {
            .about-container {
              grid-template-columns: 1fr 1fr;
              gap: 40px;
            }
            .about-heading { font-size: 28px; }
            .about-circle { width: 240px; height: 240px; }
            .about-circle-text { font-size: 70px; }
          }

          /* ✅ Mobile */
          @media (max-width: 768px) {
            .about-container {
              display: flex;
              flex-direction: column;
              text-align: center;
              gap: 40px;
            }
            .about-p, .about-quote { max-width: 100%; margin: 0 auto; }
            .about-heading { font-size: 26px; }
            .about-circle { width: 220px; height: 220px; margin-top: 30px; }
            .about-circle-text { font-size: 60px; }
            .about-quote {
              border-left: none;
              border-top: 2px solid #b59b78;
              padding-top: 14px;
              font-size: 17px;
            }
          }

          /* ✅ Small Phones */
          @media (max-width: 480px) {
            .about-container { gap: 30px; }
            .about-heading { font-size: 22px; }
            .about-p { font-size: 15px; line-height: 1.6; }
            .about-quote { font-size: 15px; }
            .about-circle { width: 180px; height: 180px; }
            .about-circle-text { font-size: 50px; }
          }
        `}
      </style>
    </section>
  );
};

export default About;
