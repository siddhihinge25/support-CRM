import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getTicketById,
  updateTicket,
  addNote,
  getNotesByTicket,
} from "../services/ticketsService";
import { Link } from "react-router-dom";



function TicketDetails() {
  const { ticketId } = useParams();

  const [ticket, setTicket] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState([]);
  const [noteText, setNoteText] = useState("");



  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const data = await getTicketById(ticketId);

        console.log("Created At:", data.created_at);
        console.log("Updated At:", data.updated_at);
        console.log("Full Ticket:", data);

        setTicket(data);
        setStatus(data.status);

        const notesData = await getNotesByTicket(ticketId);
        setNotes(notesData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (ticketId) {
      fetchTicket();
    }
  }, [ticketId]);

  const handleUpdate = async () => {
    try {
      await updateTicket(ticketId, status);

      const updatedTicket = await getTicketById(ticketId);

      setTicket(updatedTicket);
      setStatus(updatedTicket.status);

      alert("Status Updated Successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to update status");
    }
  };

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (!ticket) {
    return <div className="p-6">Ticket Not Found</div>;
  }

  const handleAddNote = async () => {
    if (!noteText.trim()) return;

    try {
      await addNote(ticketId, noteText);

      const notesData =
        await getNotesByTicket(ticketId);

      setNotes(notesData);
      setNoteText("");

    } catch (error) {
      console.error(error);
    }
  };


  return (

    <div className="max-w-4xl mx-auto p-6">

      <div className="bg-white p-6 rounded-lg shadow">

        <div className="flex justify-between items-center mb-6">
          <Link
            to="/"
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            ← Dashboard
          </Link>
        </div>

        <h1 className="text-3xl font-bold mb-6">
          Ticket Details
        </h1>

        <div className="space-y-3">
          <p>
            <strong>Ticket ID:</strong> {ticket.ticket_id}
          </p>

          <p>
            <strong>Customer Name:</strong> {ticket.customer_name}
          </p>

          <p>
            <strong>Email:</strong> {ticket.customer_email}
          </p>

          <p>
            <strong>Subject:</strong> {ticket.subject}
          </p>

          <p>
            <strong>Description:</strong> {ticket.description}
          </p>

          <p>
            <strong>Current Status:</strong> {ticket.status}
          </p>

          <div>
            <p>
              <strong>Created At:</strong>{" "}
              {new Date(ticket.created_at).toLocaleString("en-IN")}
            </p>

            <p>
              <strong>Updated At:</strong>{" "}
              {new Date(ticket.updated_at).toLocaleString("en-IN")}
            </p>

          </div>
        </div>



        <div className="mt-6">
          <label className="block mb-2 font-medium">
            Update Status
          </label>


          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border p-3 rounded w-full"
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Closed</option>
          </select>
        </div>


        <button
          onClick={handleUpdate}
          className="mt-4 bg-blue-600 text-white px-5 py-2 rounded"
        >
          Update Status
        </button>

        <div className="mt-8 border-t pt-6">

          <h2 className="text-xl font-bold mb-4">
            Notes / Comments
          </h2>

          <textarea
            value={noteText}
            onChange={(e) =>
              setNoteText(e.target.value)
            }
            placeholder="Add a note..."
            className="w-full border p-3 rounded"
            rows="3"
          />

          <button
            onClick={handleAddNote}
            className="mt-3 bg-green-600 text-white px-4 py-2 rounded"
          >
            Add Note
          </button>

          <div className="mt-6 space-y-3">

            {notes.map((note) => (
              <div
                key={note.id}
                className="bg-gray-100 p-3 rounded"
              >
                <p>{note.note_text}</p>

                <p className="text-xs text-gray-500 mt-2">
                  {new Date(
                    note.created_at
                  ).toLocaleString("en-IN", {
                    timeZone: "Asia/Kolkata",
                  })}
                </p>
              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  );


}



export default TicketDetails;