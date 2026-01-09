const FloatingWhatsApp = () => {
  const phoneNumber = "918159876691"; // no + sign
  const whatsappLogo = "/whatsappLogo.jpg";

  return (
    <a
      href={`https://wa.me/${phoneNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        width: "60px",
        height: "60px",
        backgroundColor: "#25D366",
        borderRadius: "50%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        fontSize: "28px",
        textDecoration: "none",
        boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
        zIndex: 9999,
      }}
    >
     <img
        src={whatsappLogo}
        alt="WhatsApp"
        style={{ width: "70px", height: "70px", borderRadius: "50%", objectFit: "cover" }}
      />
    </a>
  );
};

export default FloatingWhatsApp;
