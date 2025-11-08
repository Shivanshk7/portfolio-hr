import React from "react";
import { motion } from "framer-motion";

const PROFILE =
  "https://media.licdn.com/dms/image/v2/D5603AQFtJeYzm2I5Sg/profile-displayphoto-shrink_800_800/B56ZbXrjASHUAc-/0/1747375241856?e=1764201600&v=beta&t=UzslDYhHf62u2a31tcjFHp9-CAKpmBz0mmczmV50ut8";

const Hero = () => {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "640px",
        background:
          "linear-gradient(135deg, #f9f7f3 0%, #f3ede6 45%, #f6f2ee 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        color: "#2f2b27",
        padding: "60px 20px",
        boxSizing: "border-box",
      }}
    >
      {/* Decorative Background Monogram */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.15 }}
        transition={{ duration: 1.2 }}
        style={{
          position: "absolute",
          fontFamily: "Merriweather, serif",
          fontWeight: 700,
          fontSize: "360px",
          color: "#d8c7a8",
          top: "48%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          userSelect: "none",
          pointerEvents: "none",
        }}
      >
        KL
      </motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          width: "100%",
          maxWidth: "800px",
        }}
      >
        {/* Profile Image */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          whileHover={{
            boxShadow: "0 0 25px rgba(181,155,120,0.4)",
            scale: 1.05,
          }}
          style={{
            borderRadius: "50%",
            padding: "6px",
            background:
              "linear-gradient(145deg, rgba(255,255,255,1) 0%, rgba(217,200,180,0.6) 100%)",
          }}
        >
          <img
            src={PROFILE}
            alt="Kritika Lamba"
            style={{
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              border: "8px solid #fff",
              boxShadow: "0 10px 45px rgba(31,27,24,0.12)",
              objectFit: "cover",
            }}
          />
        </motion.div>

        {/* Name + Tagline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          style={{
            fontFamily: "Merriweather, serif",
            fontSize: "38px",
            margin: 0,
            letterSpacing: "0.6px",
            color: "#2d2620",
          }}
        >
          Kritika Lamba
        </motion.h1>

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "80px" }}
          transition={{ delay: 0.5, duration: 0.6 }}
          style={{
            height: "2px",
            background: "#b59b78",
            marginTop: "4px",
            borderRadius: "2px",
          }}
        ></motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          style={{
            margin: "16px 0 4px 0",
            fontFamily: "Inter, sans-serif",
            fontWeight: "500",
            color: "#6b5e52",
            fontSize: "18px",
            letterSpacing: "0.4px",
            maxWidth: "720px",
            lineHeight: "1.6",
          }}
        >
          Aligning <strong style={{ color: "#b59b78" }}>EStreet’s</strong> goals
          with human potential
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          style={{
            fontSize: "15px",
            color: "#7b6f63",
            fontWeight: "400",
            marginTop: "4px",
          }}
        >
          Human Resources Manager • People & Culture Enthusiast • TIMT MBA ’25
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "28px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <motion.a
            href="#contact"
            whileHover={{
              scale: 1.05,
              backgroundColor: "#b59b78",
              color: "#fff",
            }}
            transition={{ duration: 0.3 }}
            style={{
              padding: "12px 28px",
              border: "2px solid #b59b78",
              borderRadius: "30px",
              textDecoration: "none",
              color: "#3b342c",
              fontWeight: "600",
              letterSpacing: "0.3px",
            }}
          >
            Contact Me
          </motion.a>
          <motion.a
            href="#experience"
            whileHover={{
              scale: 1.05,
              backgroundColor: "#3b342c",
              color: "#fff",
            }}
            transition={{ duration: 0.3 }}
            style={{
              padding: "12px 28px",
              border: "2px solid #3b342c",
              borderRadius: "30px",
              textDecoration: "none",
              color: "#3b342c",
              fontWeight: "600",
              letterSpacing: "0.3px",
            }}
          >
            View Work
          </motion.a>
        </motion.div>
      </motion.div>

      {/* ✅ Responsive styling */}
      <style>
        {`
          @media (max-width: 1024px) {
            section#hero {
              min-height: 560px;
            }
            h1 {
              font-size: 34px !important;
            }
            p {
              font-size: 16px !important;
            }
          }

          @media (max-width: 768px) {
            section#hero {
              min-height: 520px;
              padding-top: 40px;
            }
            img {
              width: 160px !important;
              height: 160px !important;
            }
            h1 {
              font-size: 30px !important;
            }
            p {
              font-size: 15px !important;
              max-width: 90%;
              margin: 0 auto;
            }
          }

          @media (max-width: 480px) {
            section#hero {
              min-height: 480px;
              padding: 40px 16px;
            }
            h1 {
              font-size: 24px !important;
              line-height: 1.3;
            }
            img {
              width: 130px !important;
              height: 130px !important;
            }
            p {
              font-size: 14px !important;
              line-height: 1.5;
            }
            a {
              padding: 10px 22px !important;
              font-size: 14px !important;
            }
          }
        `}
      </style>
    </section>
  );
};

export default Hero;
