import React, { useRef } from "react";
import QRCode from "qrcode.react";

function TicketPage({ booking, onBack }) {
  const ticketRef = useRef();

  const downloadTicket = () => {
    import("html-to-image").then((htmlToImage) => {
      htmlToImage.toPng(ticketRef.current)
        .then((dataUrl) => {
          const link = document.createElement("a");
          link.download = `${booking.movieName}-ticket.png`;
          link.href = dataUrl;
          link.click();
        })
        .catch(err => console.error(err));
    });
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto", textAlign: "center" }}>
      <h2>Booking Confirmed!</h2>
      <div 
        ref={ticketRef} 
        style={{ border: "2px solid #333", borderRadius: "10px", padding: "20px", marginTop: "20px", background: "#f5f5f5" }}
      >
        <h3>{booking.movieName}</h3>
        <p><strong>Name:</strong> {booking.userName}</p>
        <p><strong>Phone:</strong> {booking.phoneNumber}</p>
        <p><strong>Tickets:</strong> {booking.tickets}</p>
        <p><strong>Price:</strong> ₹{booking.price}</p>
        <p><strong>Date:</strong> {new Date(booking.bookingDate).toLocaleString()}</p>
        <div style={{ marginTop: "20px" }}>
          <QRCode value={JSON.stringify(booking)} size={128} />
          <p style={{ fontSize: "0.8rem" }}>Scan QR to verify ticket</p>
        </div>
      </div>

      <button onClick={downloadTicket} style={{ marginTop: "20px", padding: "8px 15px", cursor: "pointer" }}>
        Download Ticket
      </button>

      <button onClick={onBack} style={{ marginTop: "10px", padding: "8px 15px", cursor: "pointer" }}>
        Back
      </button>
    </div>
  );
}

export default TicketPage;
