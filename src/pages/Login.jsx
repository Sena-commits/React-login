import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [error, setError] = useState("");

  // Si déjà "connecté", aller directement à /home
  useEffect(() => {
    const saved = localStorage.getItem("authEmail");
    if (saved) navigate("/home", { replace: true });
  }, [navigate]);

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Mini validation
    if (!email.trim()) {
      setError("Veuillez saisir un email.");
      return;
    }
    // (Optionnel) vérifier format email
    const ok = /\S+@\S+\.\S+/.test(email);
    if (!ok) {
      setError("Format d'email invalide.");
      return;
    }

    // "Connexion" simulée: on stocke l'email
    localStorage.setItem("authEmail", email);

    // Redirection vers Home
    navigate("/home", { replace: true });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Connexion</h1>
        <form onSubmit={onSubmit} style={styles.form}>
          <label style={styles.label}>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              placeholder="ex: moi@email.com"
              required
            />
          </label>

          <label style={styles.label}>
            Mot de passe
            <input
              type="password"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              style={styles.input}
              placeholder="••••••••"
              required
            />
          </label>

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.btn}>
            Se connecter
          </button>
        </form>
      </div>
    </div>
  );
}


