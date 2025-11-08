import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "120px 20px",
        background: "linear-gradient(135deg, #f8f6f1 0%, #f3ede7 100%)",
        color: "#2f2b27",
        textAlign: "center",
      }}
    >
      {/* Decorative Golden Glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 1.5 }}
        style={{
          position: "absolute",
          top: "-100px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(181,155,120,0.5) 0%, transparent 70%)",
          zIndex: 0,
          filter: "blur(40px)",
        }}
      ></motion.div>

      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          fontFamily: "Merriweather, serif",
          fontSize: "34px",
          marginBottom: "10px",
          position: "relative",
          zIndex: 2,
        }}
      >
        Let’s Connect
      </motion.h2>

      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "80px" }}
        transition={{ duration: 0.6 }}
        style={{
          height: "2px",
          background: "#b59b78",
          margin: "0 auto 30px",
          borderRadius: "2px",
          zIndex: 2,
        }}
      ></motion.div>

      {/* Intro Text */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "17px",
          color: "#6b5e52",
          maxWidth: "700px",
          margin: "0 auto 50px",
          lineHeight: "1.8",
        }}
      >
        Open to collaborations, HR projects, and speaking engagements. Whether
        you’re building teams or nurturing culture — I’d love to be part of your
        journey.
      </motion.p>

      {/* Contact Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          justifyContent: "center",
          zIndex: 2,
          position: "relative",
        }}
      >
        {/* ✅ Email Card */}
        <motion.a
          href="mailto:hr@estreet.in"
          whileHover={{
            scale: 1.05,
            boxShadow: "0 15px 40px rgba(181,155,120,0.3)",
          }}
          transition={{ duration: 0.4 }}
          style={{
            background: "#fff",
            padding: "28px",
            borderRadius: "16px",
            minWidth: "250px",
            boxShadow: "0 8px 25px rgba(31,27,24,0.06)",
            borderTop: "3px solid #b59b78",
            textDecoration: "none",
            color: "#2f2b27",
          }}
        >
          <strong
            style={{
              display: "block",
              fontFamily: "Merriweather, serif",
              fontSize: "18px",
              marginBottom: "6px",
            }}
          >
            Email
          </strong>
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              color: "#7b6f63",
              fontSize: "15px",
              display: "inline-block",
              marginTop: "4px",
            }}
          >
            hr@estreet.in
          </span>
        </motion.a>

        {/* ✅ LinkedIn Card */}
        <motion.a
          href="https://www.linkedin.com/in/kritikalamba/"
          target="_blank"
          rel="noreferrer"
          whileHover={{
            scale: 1.05,
            boxShadow: "0 15px 40px rgba(181,155,120,0.3)",
          }}
          transition={{ duration: 0.4 }}
          style={{
            background: "#fff",
            padding: "28px",
            borderRadius: "16px",
            minWidth: "250px",
            boxShadow: "0 8px 25px rgba(31,27,24,0.06)",
            borderTop: "3px solid #b59b78",
            textDecoration: "none",
            color: "#2f2b27",
          }}
        >
          <strong
            style={{
              display: "block",
              fontFamily: "Merriweather, serif",
              fontSize: "18px",
              marginBottom: "6px",
            }}
          >
            LinkedIn
          </strong>
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              color: "#7b6f63",
              fontSize: "15px",
              display: "inline-block",
              marginTop: "4px",
            }}
          >
            Kritika Lamba
          </span>
        </motion.a>
      </motion.div>

      {/* Final Signature Quote */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        style={{
          marginTop: "80px",
          fontFamily: "Merriweather, serif",
          fontSize: "20px",
          color: "#b59b78",
          fontStyle: "italic",
          zIndex: 2,
          position: "relative",
        }}
      >
        “Let’s create workplaces that inspire growth — and stories worth
        remembering.”
      </motion.div>

      {/* Responsive styling */}
      <style>
        {`
          @media (max-width: 768px) {
            section#contact {
              padding: 80px 20px;
            }
            h2 {
              font-size: 28px !important;
            }
            a {
              min-width: 200px;
              padding: 22px !important;
            }
          }

          @media (max-width: 480px) {
            section#contact {
              padding: 60px 16px;
            }
            span {
              font-size: 14px !important;
            }
          }
        `}
      </style>
    </section>
  );
};

export default Contact;
