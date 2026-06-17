import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { createFinding } from "../services/findingService";
function CreateFinding(){
    const { auditId } = useParams();

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        title: "",
        observation: "",
        recommendation: "",
        severity: "LOW",
        auditId: Number(auditId)

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,
            [e.target.name]: e.target.value

        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await createFinding(formData);

            alert("Finding Created Successfully");

            navigate(`/audit/${auditId}`);

        } catch (error) {

            console.log(error);

            alert("Failed To Create Finding");
        }
    };

    return (

        <div>

            <h2>Create Finding</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <textarea
                    name="observation"
                    placeholder="Observation"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <textarea
                    name="recommendation"
                    placeholder="Recommendation"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <select
                    name="severity"
                    onChange={handleChange}
                >

                    <option value="LOW">
                        LOW
                    </option>

                    <option value="MEDIUM">
                        MEDIUM
                    </option>

                    <option value="HIGH">
                        HIGH
                    </option>

                </select>

                <br /><br />

                <button type="submit">
                    Create Finding
                </button>

            </form>

        </div>
    );
}
export default CreateFinding;