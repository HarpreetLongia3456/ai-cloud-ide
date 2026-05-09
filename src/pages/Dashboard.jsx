import {
  Link,
} from "react-router-dom";

export default function Dashboard() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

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

      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",

          alignItems: "center",

          marginBottom: "50px",
        }}
      >

        <div>

          <h1
            style={{
              color: "#22d3ee",
              fontSize: "45px",
            }}
          >
            Welcome,
            {" "}
            {user?.name} 👋
          </h1>

          <p
            style={{
              color: "#cbd5e1",
            }}
          >
            AI Cloud IDE Dashboard
          </p>

        </div>

        <Link to="/profile">

          <button
            style={profileButton}
          >
            👤 Profile
          </button>

        </Link>

      </div>

      {/* STATS */}

      <div
        style={{
          display: "grid",

          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",

          gap: "25px",

          marginBottom: "60px",
        }}
      >

        <StatCard
          title="18+"
          desc="Programming Languages"
        />

        <StatCard
          title="AI"
          desc="Code Analysis Engine"
        />

        <StatCard
          title="Cloud"
          desc="MongoDB Storage"
        />

        <StatCard
          title="24/7"
          desc="Accessible Workspace"
        />

      </div>

      {/* ACTIONS */}

      <h2
        style={{
          color: "#22d3ee",
          marginBottom: "25px",
        }}
      >
        Quick Actions
      </h2>

      <div
        style={{
          display: "grid",

          gridTemplateColumns:
            "repeat(auto-fit, minmax(300px, 1fr))",

          gap: "30px",
        }}
      >

        <ActionCard
          title="💻 Open IDE"
          desc="Start coding in the cloud IDE environment."
          link="/ide"
        />

        <ActionCard
          title="🤖 AI Suggestions"
          desc="Get intelligent AI-based code analysis."
          link="/ide"
        />

        <ActionCard
          title="🔄 Convert Code"
          desc="Transform code between languages."
          link="/ide"
        />

        <ActionCard
          title="☁ Saved Programs"
          desc="Access your cloud saved coding history."
          link="/ide"
        />

      </div>

    </div>
  );
}

function StatCard({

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
      }}
    >

      <h1
        style={{
          color: "#22d3ee",

          fontSize: "42px",

          marginBottom: "15px",
        }}
      >
        {title}
      </h1>

      <p
        style={{
          color: "#cbd5e1",
        }}
      >
        {desc}
      </p>

    </div>
  );
}

function ActionCard({

  title,

  desc,

  link,

}) {

  return (

    <Link
      to={link}
      style={{
        textDecoration: "none",
      }}
    >

      <div
        style={{
          background: "#111827",

          padding: "30px",

          borderRadius: "16px",

          border:
            "1px solid #1e293b",

          cursor: "pointer",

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

    </Link>
  );
}

const profileButton = {

  padding: "12px 20px",

  background: "#0891b2",

  border: "none",

  borderRadius: "10px",

  color: "white",

  cursor: "pointer",

  fontWeight: "bold",

};