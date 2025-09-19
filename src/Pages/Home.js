import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {
  return (
    <div style={containerStyle}>
      {/* Hero Section */}
      <section style={heroStyle}>
        <div style={overlay}></div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={heroContent}
        >
          <h1 style={heroTitle}>🍽️ Welcome to AK's Kitchen</h1>
          <p style={heroSubtitle}>
            Unmatched hospitality, luxurious comfort, and culinary excellence.  
            Discover fine dining and premium service like never before.
          </p>
          <Link to="/menu" style={heroButton}>
            Explore Menu 🍴
          </Link>
        </motion.div>
      </section>

      {/* Services Section */}
      <section style={servicesSection}>
        <h2 style={sectionTitle}>✨ Our Services</h2>
        <div style={servicesGrid}>
          {services.map((service, i) => (
            <motion.div
              key={i}
              style={serviceCard}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <h3>{service.icon} {service.title}</h3>
              <p>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Special Offers */}
      <section style={offersSection}>
        <h2 style={{ ...sectionTitle, color: "#fff" }}>🔥 Special Offers</h2>
        <div style={offersGrid}>
          {offers.map((offer, i) => (
            <motion.div
              key={i}
              style={offerCard}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <h3>{offer.title}</h3>
              <p>{offer.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;

/* ---------------- Data ---------------- */
const services = [
  { icon: "🍳", title: "Delicious Meals", desc: "Freshly prepared multi-cuisine delights delivered to you." },
  { icon: "🏩", title: "Luxurious Rooms", desc: "Relax in modern, elegant rooms designed for your comfort." },
  { icon: "🚀", title: "Swift Delivery", desc: "Quick and reliable in-room & doorstep service." },
  { icon: "💳", title: "Seamless Payment", desc: "Multiple secure payment options for peace of mind." },
];

const offers = [
  { title: "Weekend Combo", desc: "50% off on select meals every weekend." },
  { title: "Loyalty Rewards", desc: "Earn points for every order and redeem exclusive benefits." },
  { title: "First-Time User", desc: "Enjoy ₹100 off on your first order after registration!" },
];

/* ---------------- Styles ---------------- */
const containerStyle = {
  fontFamily: "'Poppins', sans-serif",
  backgroundColor: "#f8f9fc",
  color: "#1e3c72",
};

/* Hero */
const heroStyle = {
  position: "relative",
  height: "92vh",
  backgroundImage: "url('https://source.unsplash.com/1600x900/?fine-dining,restaurant,luxury')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0 0 40px 40px",
  overflow: "hidden",
};

const overlay = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.55)",
};

const heroContent = {
  position: "relative",
  textAlign: "center",
  zIndex: 2,
  color: "#fff",
  maxWidth: "800px",
  padding: "20px",
};

const heroTitle = {
  fontSize: "3.8rem",
  fontWeight: "700",
  marginBottom: "20px",
  letterSpacing: "1px",
};

const heroSubtitle = {
  fontSize: "1.4rem",
  marginBottom: "35px",
  lineHeight: "1.6",
  opacity: 0.95,
};

const heroButton = {
  background: "linear-gradient(45deg, #ffb347, #ffcc33)",
  color: "#1e3c72",
  padding: "14px 36px",
  borderRadius: "30px",
  fontWeight: "700",
  fontSize: "1.1rem",
  textDecoration: "none",
  transition: "all 0.3s ease",
  boxShadow: "0 6px 20px rgba(255,179,71,0.4)",
};

/* Services */
const servicesSection = {
  textAlign: "center",
  padding: "80px 20px",
  background: "#fff",
  color: "#1e3c72",
};

const sectionTitle = {
  fontSize: "2.6rem",
  marginBottom: "50px",
  fontWeight: "700",
  color: "#1e3c72",
};

const servicesGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "30px",
};

const serviceCard = {
  background: "#f8f9fc",
  borderRadius: "20px",
  padding: "30px",
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
  transition: "all 0.3s ease",
};

/* Offers */
const offersSection = {
  textAlign: "center",
  padding: "80px 20px",
  background: "linear-gradient(135deg, #1e3c72, #2a5298, #764ba2)",
};

const offersGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "25px",
};

const offerCard = {
  background: "rgba(255,255,255,0.15)",
  borderRadius: "20px",
  padding: "30px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  color: "#fff",
  backdropFilter: "blur(12px)",
};
