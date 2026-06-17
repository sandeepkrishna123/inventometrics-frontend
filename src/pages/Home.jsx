

import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {

    const navigate = useNavigate();

    return (
        <div className="home">

            <nav className="home-navbar">

                <div className="logo">
                    Invento<span>Metrics</span>
                </div>

                <div className="nav-buttons">

                    <button
                        className="nav-login"
                        onClick={() =>
                            navigate("/login")
                        }
                    >
                        Login
                    </button>

                    <button
                        className="nav-register"
                        onClick={() =>
                            navigate("/register")
                        }
                    >
                        Register
                    </button>

                </div>

            </nav>

            <div className="hero">

                <div className="hero-left">

                    <div className="badge">
                        Enterprise Audit Platform
                    </div>

                    <h1 className="hero-title">
                        Modern
                        <span> Audit Intelligence </span>
                        for Enterprises
                    </h1>

                    <p className="hero-description">

                        InventoMetrics helps organizations
                        manage audits, findings, evidence,
                        approvals, and corrective actions
                        through a secure and intelligent
                        compliance platform.

                    </p>

                    <div className="hero-buttons">

                        <button
                            className="primary-btn"
                            onClick={() =>
                                navigate("/register")
                            }
                        >
                            Get Started
                        </button>

                        <button
                            className="secondary-btn"
                            onClick={() =>
                                navigate("/login")
                            }
                        >
                            Login
                        </button>

                    </div>

                    <div className="stats">

                        <div className="stat-card">
                            <h2>500+</h2>
                            <p>Audits</p>
                        </div>

                        <div className="stat-card">
                            <h2>98%</h2>
                            <p>Compliance</p>
                        </div>

                        <div className="stat-card">
                            <h2>50+</h2>
                            <p>Teams</p>
                        </div>

                    </div>

                </div>

                <div className="hero-right">

                    <div className="dashboard-card">

                        <div className="dashboard-header">
                            InventoMetrics Dashboard
                        </div>

                        <div className="dashboard-grid">

                            <div className="mini-card">
                                <h3>145</h3>
                                <p>Audits</p>
                            </div>

                            <div className="mini-card">
                                <h3>52</h3>
                                <p>Findings</p>
                            </div>

                            <div className="mini-card">
                                <h3>19</h3>
                                <p>Actions</p>
                            </div>

                            <div className="mini-card">
                                <h3>98%</h3>
                                <p>Compliance</p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <section className="features">

                <h2>
                    Everything You Need
                </h2>

                <div className="feature-grid">

                    <div className="feature-card">
                        <h3>📋 Audit Lifecycle</h3>
                        <p>
                            Create, assign and
                            monitor audits.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>🔒 Evidence</h3>
                        <p>
                            Upload and manage
                            audit evidence securely.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>👥 Role Access</h3>
                        <p>
                            Admin, Manager and
                            Auditor workflows.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>✅ Corrective Actions</h3>
                        <p>
                            Track issues until
                            closure.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>📊 Analytics</h3>
                        <p>
                            Real-time dashboards
                            and insights.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>⚡ Automation</h3>
                        <p>
                            Faster approvals and
                            workflows.
                        </p>
                    </div>

                </div>

            </section>

            <footer className="footer">
                © 2026 InventoMetrics
            </footer>

        </div>
    );
}

export default Home;
