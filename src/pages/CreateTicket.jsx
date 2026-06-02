import { useState } from "react";
import { createTicket } from "../services/ticketsService";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";



function CreateTicket() {


  const navigate = useNavigate();
  const [formData, setFormData] = useState({

    customerName: "",
    customerEmail: "",
    subject: "",
    description: "",
  });

  const [createdTicket, setCreatedTicket] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();


    try {
      const result = await createTicket(formData);

      setCreatedTicket(result[0]);



      setFormData({
        customerName: "",
        customerEmail: "",
        subject: "",
        description: "",
      });
    } catch (error) {
      console.error(error);
      alert("Error creating ticket");
    }




    setTimeout(() => {
      navigate("/");
    }, 1000);


  };

  return (



    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Create Support Ticket
      </h1>

      <div className="flex justify-between items-center mb-6">
        <Link
          to="/"
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          ← Dashboard
        </Link>
      </div>

      {createdTicket && (
        <div className="relative bg-green-100 border border-green-400 text-green-800 p-4 rounded mb-6">

          <div className="flex justify-between items-start">
            <h3 className="font-bold">
              ✓ Ticket Created Successfully!
            </h3>

            <button
              onClick={() => setCreatedTicket(null)}
              className="font-bold text-lg hover:text-red-600"
            >
              ✕
            </button>
          </div>

          <p className="mt-2">
            <strong>Ticket ID:</strong> {createdTicket.ticket_id}
          </p>

          <p>
            <strong>Created At:</strong>{" "}
            {new Date(createdTicket.created_at).toLocaleString("en-IN")}

          </p>

          <p className="mt-2 text-sm">
            Redirecting to dashboard...
          </p>

        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={formData.customerName}
          onChange={handleChange}
          className="w-full border p-3 rounded"
          required
        />

        <input
          type="email"
          name="customerEmail"
          placeholder="Customer Email"
          value={formData.customerEmail}
          onChange={handleChange}
          className="w-full border p-3 rounded"
          required
        />

        <input
          type="text"
          name="subject"
          placeholder="Issue Subject"
          value={formData.subject}
          onChange={handleChange}
          className="w-full border p-3 rounded"
          required
        />

        <textarea
          name="description"
          placeholder="Describe the issue..."
          value={formData.description}
          onChange={handleChange}
          className="w-full border p-3 rounded"
          rows="5"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Create Ticket
        </button>

      </form>
    </div>
  );
}

export default CreateTicket;