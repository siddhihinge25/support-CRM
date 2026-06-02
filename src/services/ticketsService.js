import supabase from "../lib/supabase";


// Create New Ticket
export const createTicket = async (ticketData) => {
  const ticketId = `TKT-${Date.now()}`;

  const { data, error } = await supabase
    .from("tickets")
    .insert([
      {
        ticket_id: ticketId,
        customer_name: ticketData.customerName,
        customer_email: ticketData.customerEmail,
        subject: ticketData.subject,
        description: ticketData.description,
        status: "Open",
      },
    ])
    .select();

  if (error) {
    console.error(error);
    throw error;
  }

  return data;
};

// Get All Tickets
export const getTickets = async () => {
  const { data, error } = await supabase
    .from("tickets")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    throw error;
  }

  return data;
};

// Get Single Ticket
export const getTicketById = async (ticketId) => {
  const { data, error } = await supabase
    .from("tickets")
    .select("*")
    .eq("ticket_id", ticketId)
    .single();

  if (error) {
    console.error(error);
    throw error;
  }

  return data;
};

// Update Ticket Status
export const updateTicket = async (ticketId, status) => {
  const { data, error } = await supabase
    .from("tickets")
    .update({
      status,
      updated_at: new Date(),
    })
    .eq("ticket_id", ticketId)
    .select();

  if (error) {
    console.error(error);
    throw error;
  }

  return data;
};

export const deleteTicket = async (ticketId) => {
  const { error } = await supabase
    .from("tickets")
    .delete()
    .eq("ticket_id", ticketId);

  if (error) {
    console.error(error);
    throw error;
  }

  

  return true;
};

// Add Note
export const addNote = async (ticketId, noteText) => {
  const { data, error } = await supabase
    .from("notes")
    .insert([
      {
        ticket_id: ticketId,
        note_text: noteText,
      },
    ])
    .select();

  if (error) throw error;

  return data;
};

// Get Notes By Ticket
export const getNotesByTicket = async (ticketId) => {
  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .eq("ticket_id", ticketId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
};