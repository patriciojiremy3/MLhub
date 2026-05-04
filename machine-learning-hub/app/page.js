import Link from "next/link"

export default function Home() {
  return (
    <main style={styles.container}>
      <h1 style={styles.title}>Machine Learning Hub</h1>
      <p style={styles.subtitle}>
        Explore simple concepts and tools for machine learning.
      </p>

      <Link href="/auth">
        <button style={styles.button}>Get Started</button>
      </Link>
    </main>
  )
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #667eea, #764ba2)",
    color: "white",
  },
  title: {
    fontSize: "3rem",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "1.2rem",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "white",
    color: "#333",
  },
}