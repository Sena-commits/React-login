import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("authEmail");
    setEmail(saved || "");
  }, []);

  const logout = () => {
    localStorage.removeItem("authEmail");
    navigate("/login", { replace: true });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>
          {email ? `Bonjour ${email}` : "Bonjour "}
        </h1>
        <p style={{ marginTop: 8 }}>
          Vous êtes connecté. Ceci est la page <strong>Home</strong>.
        </p>
        <button onClick={logout} style={styles.btn}>
          Se déconnecter
        </button>
      </div>
    </div>
  );
}



