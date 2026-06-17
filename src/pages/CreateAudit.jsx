import { useNavigate } from "react-router-dom";
import './CreateAudit.css';
import { createAudit } from "../services/auditService";
import { useState } from "react";
function CreateAudit(){
    const navigate = useNavigate();

  const [formData, setFormData] = useState({
    auditName: "",
    description: "",
    duedate: ""
  });

  const [message, setMessage] =
    useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
      e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await createAudit(formData);

      setMessage(
        "Audit Created Successfully"
      );

      navigate("/audits");

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Failed to Create Audit"
      );
    }
  };

  return (

    <div className="audit-container">

      <form
        className="audit-form"
        onSubmit={handleSubmit}
      >

        <h2>Create Audit</h2>

        <input
          type="text"
          name="auditName"
          placeholder="Audit Name"
          value={formData.auditName}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="duedate"
          value={formData.duedate}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Create Audit
        </button>

        <p>{message}</p>

      </form>

    </div>
  );
}
export default CreateAudit;