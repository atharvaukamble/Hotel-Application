import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <div style={containerStyle}>
      {/* Hero Section */}
      <section style={heroStyle}>
        <h1 style={heroTitle}>Welcome to AK's Kitchen</h1>
        <p style={heroSubtitle}>
          A luxurious dining and hospitality experience blending world-class food, 
          technology-driven service, and timeless comfort.
        </p>
      </section>

      {/* Mission & Vision */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>Our Mission</h2>
        <p style={sectionText}>
          To delight every guest with exceptional service, comfort, and culinary mastery — 
          ensuring memories that last a lifetime.
        </p>

        <h2 style={sectionTitle}>Our Vision</h2>
        <p style={sectionText}>
          To become the most trusted and innovative hotel & dining chain globally, 
          bringing together hospitality and technology seamlessly.
        </p>
      </section>

      {/* Why Choose Us */}
      <section style={whyChooseSection}>
        <h2 style={sectionTitle}>Why Choose AK's Kitchen?</h2>
        <div style={whyGrid}>
          <div style={whyCard}>
            <img src="https://img.icons8.com/fluency/96/chef-hat.png" alt="Food" />
            <h3>World-Class Cuisine</h3>
            <p>From traditional Indian to global favorites, crafted by top chefs.</p>
          </div>
          <div style={whyCard}>
            <img src="https://cdn.vectorstock.com/i/1000x1000/59/27/hotel-hospitality-logo-design-template-vector-20825927.webp" alt="Hospitality" width={50}height={50} />
            <h3>Unmatched Hospitality</h3>
            <p>Personalized service and a welcoming ambiance for every guest.</p>
          </div>
          <div style={whyCard}>
            <img src="https://img.icons8.com/fluency/96/online-order.png" alt="Technology" />
            <h3>Smart Technology</h3>
            <p>Seamless online ordering, digital menus, and smooth experiences.</p>
          </div>
        </div>
      </section>

      {/* Branches */}
      <section style={branchesSection}>
        <h2 style={sectionTitle}>Our Branches</h2>
        <div style={branchGrid}>
          {branches.map((branch, i) => (
            <div key={i} style={branchCard}>
              <img src={branch.image} alt={branch.city} style={branchImage} />
              <h3>{branch.city}</h3>
              <p>{branch.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Specialties */}
      <section style={specialtySection}>
        <h2 style={sectionTitle}>Our Specialties</h2>
        <div style={specialtyGrid}>
          {specialties.map((item, i) => (
            <div key={i} style={specialtyCard}>
              <img src={item.icon} alt={item.name} style={specialtyIcon} />
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Chefs */}
      <section style={teamSection}>
        <h2 style={sectionTitle}>Meet Our Chefs</h2>
        <div style={teamGrid}>
          {chefs.map((chef, i) => (
            <div key={i} style={teamCard}>
              <img src={chef.image} alt={chef.name} style={ownerImage} />
              <h3>{chef.name}</h3>
              <p>{chef.role}</p>
              <p>{chef.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Owner */}
      <section style={teamSection}>
        <h2 style={sectionTitle}>Meet Our Owner</h2>
        <div style={teamCard}>
          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="Owner"
            style={ownerImage}
          />
          <h3>Atharva Kamble</h3>
          <p>Founder & Visionary</p>
          <p>
            Passionate about hospitality and innovation, Atharva founded AK's Kitchen 
            with a dream to merge tradition, taste, and technology.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section style={testimonialSection}>
        <h2 style={sectionTitle}>What Our Guests Say</h2>
        <div style={testimonialGrid}>
          {testimonials.map((t, i) => (
            <div key={i} style={testimonialCard}>
              <p>"{t.feedback}"</p>
              <h4>- {t.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Future Plans */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>Future Expansion</h2>
        <p style={sectionText}>
          AK’s Kitchen is planning to open new branches in **Bangalore**, **Pune**, and **Dubai** 
          — bringing our signature experience closer to you!
        </p>
      </section>
    </div>
  );
}

export default About;

/* ---------------- Data ---------------- */
const branches = [
  {
    city: "Mumbai",
    description: "A luxurious escape in the heart of the financial capital.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOCORjLSw4YTYvJHd-tIu41XjG8gx1uAmNLA&s",
  },
  {
    city: "Delhi",
    description: "Where tradition meets modern comfort.",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/c6/32/11/hyatt-regency-delhi.jpg?w=900&h=500&s=1",
  },
  {
    city: "Goa",
    description: "Beachside relaxation with world-class service.",
    image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/20/29/1b/the-lalit-golf-spa-resort.jpg?w=300&h=300&s=1"
  },
];

const specialties = [
  {
    name: "Indian Cuisine",
    desc: "Authentic spices and traditional recipes that feel like home.",
    icon: "https://img.icons8.com/color/96/000000/india.png",
  },
  {
    name: "Continental Dishes",
    desc: "Classic European dishes crafted with a modern twist.",
    icon: "https://img.icons8.com/color/96/000000/restaurant.png",
  },
  {
    name: "Desserts",
    desc: "Heavenly treats to make every meal unforgettable.",
    icon: "https://img.icons8.com/color/96/000000/cake.png",
  },
  {
    name: "Beverages",
    desc: "Refreshing mocktails, juices, and signature drinks.",
    icon: "https://img.icons8.com/color/96/000000/cocktail.png",
  },
  {
    name: "Healthy Choices",
    desc: "Nutritious meals crafted for a balanced lifestyle.",
    icon: "https://img.icons8.com/color/96/000000/salad.png",
  },
];

const chefs = [
  {
    name: "Chef Arjun Mehta",
    role: "Head Chef - Indian Cuisine",
    bio: "Expert in traditional Indian flavors with a modern touch.",
    image: "https://i.pravatar.cc/150?img=20",
  },
  {
    name: "Chef Sarah Johnson",
    role: "Pastry Chef",
    bio: "Creates mouth-watering desserts that delight every guest.",
    image: "https://i.pravatar.cc/150?img=30",
  },
  {
    name: "Chef Marco Rossi",
    role: "Continental Specialist",
    bio: "Bringing Italian and French classics to your table.",
    image: "https://i.pravatar.cc/150?img=40",
  },
];

const testimonials = [
  { name: "Priya Sharma", feedback: "AK's Kitchen made my birthday unforgettable. Amazing service!" },
  { name: "John Mathews", feedback: "Best pizza I’ve had in India. Truly world-class!" },
  { name: "Ayesha Khan", feedback: "I love the online ordering experience — fast, easy, and smooth." },
];

/* ---------------- Styles ---------------- */
const containerStyle = {
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  color: "#1e3c72",
};

const heroStyle = {
  textAlign: "center",
  padding: "70px 20px",
  background: "linear-gradient(to right, #a1c4fd, #c2e9fb)",
  borderRadius: "0 0 20px 20px",
  marginBottom: "50px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
};

const heroTitle = {
  fontSize: "3rem",
  fontWeight: "700",
  marginBottom: "20px",
};

const heroSubtitle = {
  fontSize: "1.2rem",
  maxWidth: "700px",
  margin: "0 auto",
};

const sectionStyle = {
  textAlign: "center",
  padding: "50px 20px",
};

const sectionTitle = {
  fontSize: "2rem",
  marginBottom: "20px",
  fontWeight: "600",
};

const sectionText = {
  fontSize: "1.1rem",
  maxWidth: "700px",
  margin: "0 auto 40px auto",
  lineHeight: "1.6",
};

/* Why Choose Us */
const whyChooseSection = {
  background: "#f0f8ff",
  padding: "60px 20px",
  textAlign: "center",
};

const whyGrid = {
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: "20px",
};

const whyCard = {
  background: "#fff",
  borderRadius: "15px",
  padding: "20px",
  width: "250px",
  boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
};

/* Branches */
const branchesSection = {
  textAlign: "center",
  padding: "50px 20px",
  background: "#f9f9f9",
};

const branchGrid = {
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: "20px",
};

const branchCard = {
  background: "#fff",
  borderRadius: "15px",
  boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
  padding: "20px",
  width: "280px",
};

const branchImage = {
  width: "100%",
  borderRadius: "10px",
  marginBottom: "15px",
};

/* Specialties */
const specialtySection = {
  textAlign: "center",
  padding: "50px 20px",
};

const specialtyGrid = {
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: "20px",
};

const specialtyCard = {
  background: "#f0f8ff",
  padding: "25px",
  borderRadius: "15px",
  boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
  width: "250px",
  textAlign: "center",
};

const specialtyIcon = {
  width: "60px",
  marginBottom: "15px",
};

/* Chefs & Owner */
const teamSection = {
  textAlign: "center",
  padding: "50px 20px",
  background: "#f9f9f9",
};

const teamGrid = {
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: "20px",
};

const teamCard = {
  background: "#f0f8ff",
  display: "inline-block",
  padding: "30px",
  borderRadius: "20px",
  boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
  maxWidth: "300px",
};

const ownerImage = {
  borderRadius: "50%",
  width: "150px",
  height: "150px",
  marginBottom: "20px",
};

/* Testimonials */
const testimonialSection = {
  padding: "50px 20px",
  textAlign: "center",
};

const testimonialGrid = {
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: "20px",
};

const testimonialCard = {
  background: "#fff",
  borderRadius: "15px",
  boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
  padding: "20px",
  width: "280px",
  fontStyle: "italic",
};
