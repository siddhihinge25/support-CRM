import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTickets, deleteTicket } from "../services/ticketsService";


function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const handleDelete = async (ticketId) => {
    const confirmDelete = window.confirm(
      "Delete this ticket?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTicket(ticketId);

      setTickets(
        tickets.filter(
          (ticket) => ticket.ticket_id !== ticketId
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const loadTickets = async () => {
      try {
        const data = await getTickets();
        setTickets(data || []);
      } catch (error) {
        console.error("Error fetching tickets:", error);
      }
    };

    loadTickets();
  }, []);

  const filteredTickets = tickets.filter((ticket) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      ticket.customer_name?.toLowerCase().includes(searchText) ||
      ticket.customer_email?.toLowerCase().includes(searchText) ||
      ticket.subject?.toLowerCase().includes(searchText) ||
      ticket.description?.toLowerCase().includes(searchText) ||
      ticket.ticket_id?.toLowerCase().includes(searchText);;

    const matchesStatus =
      status === "All" || ticket.status === status;

    return matchesSearch && matchesStatus;
  });

  const totalTickets = tickets.length;

  const openTickets = tickets.filter(
    (ticket) => ticket.status === "Open"
  ).length;

  const inProgressTickets = tickets.filter(
    (ticket) => ticket.status === "In Progress"
  ).length;

  const closedTickets = tickets.filter(
    (ticket) => ticket.status === "Closed"
  ).length;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold">Support CRM</h1>

          <Link
            to="/create"
            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
          >
            + Create Ticket
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

          <div className="bg-white p-5 rounded-lg shadow">
            <p className="text-gray-500">
              Total Tickets
            </p>

            <h2 className="text-3xl font-bold">
              {totalTickets}
            </h2>
          </div>

          <div className="bg-green-100 p-5 rounded-lg shadow">
            <p className="text-green-700">
              Open
            </p>

            <h2 className="text-3xl font-bold">
              {openTickets}
            </h2>
          </div>

          <div className="bg-yellow-100 p-5 rounded-lg shadow">
            <p className="text-yellow-700">
              In Progress
            </p>

            <h2 className="text-3xl font-bold">
              {inProgressTickets}
            </h2>
          </div>

          <div className="bg-red-100 p-5 rounded-lg shadow">
            <p className="text-red-700">
              Closed
            </p>

            <h2 className="text-3xl font-bold">
              {closedTickets}
            </h2>
          </div>

        </div>

        {/* Search & Filter */}
        <div className="bg-white p-4 rounded-lg shadow mb-6 flex gap-4">
          <input
            type="text"
            placeholder="Search by Name, Email, Subject, Ticket ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-3 rounded flex-1"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border p-3 rounded"
          >
            <option value="All">All</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        {/* Ticket List */}
        {filteredTickets.length === 0 ? (
          <div className="bg-white p-6 rounded-lg shadow text-center">
            No Tickets Found
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTickets.map((ticket) => (
              <Link
                key={ticket.id}
                to={`/ticket/${ticket.ticket_id}`}
                className="block bg-white p-5 rounded-lg shadow hover:shadow-lg transition"
              >
                <div className="flex justify-between items-start">

                  <div>
                    <h2 className="text-xl font-semibold">
                      {ticket.subject}
                    </h2>

                    <p className="text-gray-700">
                      Name:  {ticket.customer_name}
                    </p>

                    <p className="text-gray-500">
                      Email: {ticket.customer_email}
                    </p>

                    <p className="text-sm text-gray-400 mt-2">
                      ID :{ticket.ticket_id}
                    </p>

                    <p className="text-sm text-gray-400">
                      Create Date:{" "}
                      {new Date(ticket.created_at).toLocaleString("en-IN", {
                        timeZone: "Asia/Kolkata",
                      })}
                    </p>


                  </div>

                  <div className="flex items-center gap-3">

                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm ${ticket.status === "Open"
                          ? "bg-green-500"
                          : ticket.status === "In Progress"
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                    >
                      {ticket.status}
                    </span>

                    <Link
                      to={`/ticket/${ticket.ticket_id}`}
                      className="text-xl"
                      title="View Ticket"
                    >
                      👁️
                    </Link>

                    <button
                      onClick={(e) => {
                        e.preventDefault(); // prevents card click
                        handleDelete(ticket.ticket_id);
                      }}
                      className="text-xl"
                      title="Delete Ticket"
                    >
                      🗑️
                    </button>

                  </div>

                </div>
              </Link>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;