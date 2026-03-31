import React, { useState } from "react";

// 👉 Import your practice components here
// import ToastDemo from "./components/ToastDemo";
// import ModalDemo from "./components/ModalDemo";

type ComponentKey = "home" | "toast" | "modal";

const App: React.FC = () => {
  const [active, setActive] = useState<ComponentKey>("home");

  const renderComponent = () => {
    switch (active) {
      case "toast":
        return <div>Toast Demo Component</div>; // replace later
      case "modal":
        return <div>Modal Demo Component</div>;
      default:
        return <Home />;
    }
  };

  return (
    <div style={styles.app}>
      <Sidebar active={active} setActive={setActive} />
      <div style={styles.content}>{renderComponent()}</div>
    </div>
  );
};

export default App;

// 🏠 Home Screen
const Home = () => (
  <div>
    <h1>React Practice Playground 🚀</h1>
    <p>Select a component from the sidebar to start.</p>
  </div>
);

// 📚 Sidebar Navigation
const Sidebar = ({
  active,
  setActive,
}: {
  active: ComponentKey;
  setActive: (key: ComponentKey) => void;
}) => {
  const items: { key: ComponentKey; label: string }[] = [
    { key: "home", label: "Home" },
    { key: "toast", label: "Toast System" },
    { key: "modal", label: "Modal System" },
  ];

  return (
    <div style={styles.sidebar}>
      <h3 style={{ marginBottom: 20 }}>Components</h3>

      {items.map((item) => (
        <div
          key={item.key}
          onClick={() => setActive(item.key)}
          style={{
            ...styles.navItem,
            ...(active === item.key ? styles.activeNavItem : {}),
          }}
        >
          {item.label}
        </div>
      ))}
    </div>
  );
};

// 🎨 Styles
const styles: { [key: string]: React.CSSProperties } = {
  app: {
    display: "flex",
    height: "100vh",
    fontFamily: "sans-serif",
  },
  sidebar: {
    width: "220px",
    background: "#1e1e2f",
    color: "#fff",
    padding: "20px",
  },
  navItem: {
    padding: "10px",
    marginBottom: "8px",
    borderRadius: "6px",
    cursor: "pointer",
    background: "#2c2c3e",
  },
  activeNavItem: {
    background: "#4caf50",
  },
  content: {
    flex: 1,
    padding: "20px",
    overflow: "auto",
  },
};
