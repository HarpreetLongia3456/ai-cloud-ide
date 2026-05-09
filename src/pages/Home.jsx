import {
  Link,
} from "react-router-dom";

export default function Home() {

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #020617, #0f172a)",

        color: "white",

        padding: "40px",
      }}
    >

      {/* HERO */}

      <div
        style={{
          textAlign: "center",
          marginTop: "80px",
        }}
      >

        <h1
          style={{
            fontSize: "70px",
            color: "#22d3ee",
            marginBottom: "20px",
          }}
        >
          AI Cloud IDE 🚀
        </h1>

        <p
          style={{
            fontSize: "22px",
            color: "#cbd5e1",
            maxWidth: "900px",
            margin: "auto",
            lineHeight: "1.8",
          }}
        >
          A Full Stack AI-Powered
          Multi-Language Cloud IDE
          with Authentication,
          Code Execution,
          AI Suggestions,
          Code Conversion,
          Cloud Storage,
          Collaboration Chat,
          and Modern Developer
          Workspace.
        </p>

        {/* BUTTONS */}

        <div
          style={{
            marginTop: "40px",
            display: "flex",
            justifyContent: "center",
            gap: "20px",
          }}
        >

          <Link to="/register">

            <button
              style={primaryButton}
            >
              Get Started
            </button>

          </Link>

          <Link to="/login">

            <button
              style={secondaryButton}
            >
              Login
            </button>

          </Link>

        </div>

      </div>

      {/* FEATURES */}

      <div
        style={{
          marginTop: "120px",
        }}
      >

        <h2
          style={{
            textAlign: "center",
            color: "#22d3ee",
            fontSize: "42px",
            marginBottom: "50px",
          }}
        >
          Powerful Features
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(280px, 1fr))",

            gap: "30px",
          }}
        >

          <FeatureCard
            title="🤖 AI Analysis"
            desc="Smart AI-based code suggestions and improvements."
          />

          <FeatureCard
            title="💻 Multi Language"
            desc="Supports Python, Java, C++, JavaScript and many more."
          />

          <FeatureCard
            title="☁ Cloud Storage"
            desc="Save and access code anytime using MongoDB cloud storage."
          />

          <FeatureCard
            title="🔄 Code Converter"
            desc="Convert code between multiple programming languages."
          />

          <FeatureCard
            title="💬 Team Chat"
            desc="Collaborative coding communication system."
          />

          <FeatureCard
            title="🌙 Theme Switcher"
            desc="Professional dark/light coding environment."
          />

        </div>

      </div>

      {/* FOOTER */}

      <div
        style={{
          textAlign: "center",
          marginTop: "120px",
          color: "#94a3b8",
        }}
      >

        Built with MERN Stack,
        MongoDB,
        React,
        Express,
        Node.js,
        Monaco Editor,
        Judge0 API,
        and AI Integration.

      </div>

    </div>
  );
}

function FeatureCard({

  title,

  desc,

}) {

  return (

    <div
      style={{
        background: "#111827",

        padding: "30px",

        borderRadius: "16px",

        border:
          "1px solid #1e293b",

        transition: "0.3s",
      }}
    >

      <h2
        style={{
          color: "#22d3ee",
          marginBottom: "15px",
        }}
      >
        {title}
      </h2>

      <p
        style={{
          color: "#cbd5e1",
          lineHeight: "1.7",
        }}
      >
        {desc}
      </p>

    </div>
  );
}

const primaryButton = {

  padding: "14px 28px",

  background: "#0891b2",

  border: "none",

  borderRadius: "10px",

  color: "white",

  fontSize: "17px",

  fontWeight: "bold",

  cursor: "pointer",

};

const secondaryButton = {

  padding: "14px 28px",

  background: "transparent",

  border: "1px solid #22d3ee",

  borderRadius: "10px",

  color: "#22d3ee",

  fontSize: "17px",

  fontWeight: "bold",

  cursor: "pointer",

};