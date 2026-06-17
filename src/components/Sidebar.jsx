import { Link } from "react-router-dom";

function Sidebar() {

    const role =
        localStorage.getItem("role");

    return (

        <div
            style={{
                width: "250px",
                minHeight: "100vh",
                background: "#1e293b",
                color: "white",
                padding: "20px"
            }}
        >

            <ul
                style={{
                    listStyle: "none",
                    padding: 0
                }}
            >

                {role === "ADMIN" && (

                    <>
                        <li>
                            <Link
                                to="/admin-dashboard"
                                style={{
                                    color: "white"
                                }}
                            >
                                Dashboard
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/audits"
                                style={{
                                    color: "white"
                                }}
                            >
                                Audits
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/audit/create"
                                style={{
                                    color: "white"
                                }}
                            >
                                Create Audit
                            </Link>
                        </li>
                    </>

                )}

                {role === "AUDITOR" && (

                    <>
                        <li>
                            <Link
                                to="/auditor-dashboard"
                                style={{
                                    color: "white"
                                }}
                            >
                                My Audits
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/my-actions"
                                style={{
                                    color: "white"
                                }}
                            >
                                My Actions
                            </Link>
                        </li>
                    </>

                )}

                {role === "MANAGER" && (

                    <>
                        <li>
                            <Link
                                to="/manager-dashboard"
                                style={{
                                    color: "white"
                                }}
                            >
                                Dashboard
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/submitted-audits"
                                style={{
                                    color: "white"
                                }}
                            >
                                Submitted Audits
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/action/create"
                                style={{
                                    color: "white"
                                }}
                            >
                                Create Action
                            </Link>
                        </li>
                    </>

                )}

            </ul>

        </div>
    );
}

export default Sidebar;