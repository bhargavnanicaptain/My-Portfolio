import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <style>
        {`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          }

          .home {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            padding: 1rem;

            /* Background Image placed on the wrapper */
            background-image: url("/home-bg.png");
            background-size: cover; 
            background-position: center;
            background-repeat: no-repeat;
            border:0px;
            border-radius:25px;
          }

          /* --- THE GLASS CONTAINER STYLE --- */
          .glass-container {
            /* 1. Semi-transparent white background (adjust 0.25 for opacity) */
            background: rgba(255, 255, 255, 0.25);
            
            /* 2. The Blur Effect */
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);

            /* 3. Glass Borders and Shadow */
            border: 1px solid rgba(255, 255, 255, 0.4);
            border-radius: 25px;
            box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
            
            /* Layout */
            padding: 3rem;
            max-width: 900px;
            width: 100%;
            text-align: center;
            animation: slideIn 1s ease forwards;
          }

          .hero {
            position: relative;
            z-index: 1;
          }

          .wave-button {
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 0 auto 1rem auto;
            animation: fadeInProfile 1.5s ease forwards;
          }

          .profile-image {
            width: 220px;
            height: 220px;
            object-fit: cover;
            border-radius: 50%;
            border: 4px solid #00c4ff;
            box-shadow: 0 0 25px rgba(0, 196, 255, 0.5);
            transition: transform 0.4s ease;
            background: white;
          }

          .profile-image:hover {
            transform: scale(1.05) rotate(2deg);
          }

          h1.glow {
            font-size: 2.5rem;
            color: #0a192f;
            /* Added a text shadow to make it readable on glass */
            text-shadow: 0 2px 5px rgba(255,255,255, 0.5); 
            animation: glow 2s ease-in-out infinite alternate;
            margin-top: 1rem;
          }

          .fade-in {
            opacity: 0;
            animation: fadeIn 2s ease 0.5s forwards;
            font-size: 1.2rem;
            color: #0a192f;
            font-weight: 600; /* Made slightly bolder for glass */
            margin-top: 0.5rem;
          }

          .logo {
            height: 24px;
            margin-left: 8px;
            vertical-align: middle;
            border-radius: 4px;
            display: inline-block;
            box-shadow: 0 0 6px rgba(0, 196, 255, 0.3);
            opacity: 0;
            transform: scale(0.95);
            animation: logoFadeIn 1.5s ease forwards;
          }

          /* Animations */
          @keyframes fadeInProfile {
            from { opacity: 0; transform: scale(0.9) translateY(10px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
          }

          @keyframes slideIn {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }

          @keyframes glow {
            from { text-shadow: 0 0 10px #00c4ff; }
            to { text-shadow: 0 0 25px #00f0ff; }
          }

          @keyframes fadeIn {
            to { opacity: 1; }
          }

          @keyframes logoFadeIn {
            to { opacity: 1; transform: scale(1); }
          }

          /* Responsive */
          @media (max-width: 768px) {
            .glass-container {
                padding: 1.5rem; /* Less padding on mobile */
            }
            .profile-image {
              width: 170px;
              height: 170px;
            }
            h1.glow {
              font-size: 1.8rem;
            }
            .fade-in {
              font-size: 1rem;
            }
          }
        `}
      </style>

      {/* Glass Container Wraps the Hero Section */}
      <div className="glass-container">
        <div className="hero">
          <div className="wave-button">
            
              <a 
    href="https://www.linkedin.com/in/vtbhargav-tech/" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <img
      src="/Profile.jpg"
      alt="V.T. Bhargav"
      className="profile-image"
    />
    </a>
            
          </div>

          <h1 className="glow">Hi, I'm V.T. BHARGAV</h1>

          <p className="fade-in">
            Cloud Explorer • Frontend Developer • RPA Engineer • Java Developer
          </p>

          <p className="fade-in">
            Working as Digital Associate Engineer in RPA domain at Sonata Software
            <a
              href="https://www.sonata-software.com/"
              target="_blank"
              rel="noreferrer"
            >
              <img src="/Sonata.jpg" className="logo" alt="Sonata Software" />
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;