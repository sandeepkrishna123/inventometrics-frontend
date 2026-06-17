import { useEffect, useState } from "react";
import { createAction } from "../services/actionService";
import { getAllAudits } from "../services/auditService";
import { getAuditors } from "../services/userService";

function CreateAction() {

    const [formData, setFormData] =
        useState({
            title: "",
            description: "",
            dueDate: "",
            auditId: "",
            assignedUserId: ""
        });

    const [audits, setAudits] =
        useState([]);

    const [auditors, setAuditors] =
        useState([]);

    const [message, setMessage] =
        useState("");

    useEffect(() => {

        loadAudits();
        loadAuditors();

    }, []);

    const loadAudits =
        async () => {

            try {

                const data =
                    await getAllAudits();

                setAudits(data);

            } catch (error) {

                console.log(error);
            }
        };

    const loadAuditors =
        async () => {

            try {

                const data =
                    await getAuditors();

                setAuditors(data);

            } catch (error) {

                console.log(error);
            }
        };

    const handleChange =
        (e) => {

            setFormData({

                ...formData,

                [e.target.name]:
                    e.target.value
            });
        };

    const handleSubmit =
        async (e) => {

            e.preventDefault();

            try {

                await createAction(
                    formData
                );

                setMessage(
                    "Action Created Successfully"
                );

                setFormData({
                    title: "",
                    description: "",
                    dueDate: "",
                    auditId: "",
                    assignedUserId: ""
                });

            } catch (error) {

                console.log(error);

                setMessage(
                    "Failed to create action"
                );
            }
        };

    return (

        <div>

            <h2>
                Create Corrective Action
            </h2>

            <form
                onSubmit={
                    handleSubmit
                }
            >

                <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={
                        formData.title
                    }
                    onChange={
                        handleChange
                    }
                    required
                />

                <br />
                <br />

                <textarea
                    name="description"
                    placeholder="Description"
                    value={
                        formData.description
                    }
                    onChange={
                        handleChange
                    }
                    required
                />

                <br />
                <br />

                <input
                    type="date"
                    name="dueDate"
                    value={
                        formData.dueDate
                    }
                    onChange={
                        handleChange
                    }
                    required
                />

                <br />
                <br />

                <select
                    name="auditId"
                    value={
                        formData.auditId
                    }
                    onChange={
                        handleChange
                    }
                    required
                >

                    <option value="">
                        Select Audit
                    </option>

                    {audits.map(
                        (audit) => (

                            <option
                                key={
                                    audit.id
                                }
                                value={
                                    audit.id
                                }
                            >
                                {
                                    audit.auditCode
                                }
                                {" - "}
                                {
                                    audit.auditName
                                }
                            </option>

                        )
                    )}

                </select>

                <br />
                <br />

                <select
                    name="assignedUserId"
                    value={
                        formData.assignedUserId
                    }
                    onChange={
                        handleChange
                    }
                    required
                >

                    <option value="">
                        Select Auditor
                    </option>

                    {auditors.map(
                        (user) => (

                            <option
                                key={
                                    user.id
                                }
                                value={
                                    user.id
                                }
                            >
                                {
                                    user.name
                                }
                                {" ("}
                                {
                                    user.email
                                }
                                {")"}
                            </option>

                        )
                    )}

                </select>

                <br />
                <br />

                <button
                    type="submit"
                >
                    Create Action
                </button>

            </form>

            <p>
                {message}
            </p>

        </div>
    );
}

export default CreateAction;