import { useState } from "react";
import { ArrowRight, Camera, Mail, Globe } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer
      style={{
        background: "var(--primary-green)",
        color: "white",
        padding: "6rem 2rem 2rem",
      }}
    >
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "4rem",
          marginBottom: "4rem",
        }}
      >
        {/* Brand Col */}
        <div style={{ flex: 1.5 }}>
          <h2
            style={{ color: "white", marginBottom: "1rem", fontSize: "2.5rem" }}
          >
            Ayurcare.
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.8,
              marginBottom: "2rem",
            }}
          >
            Rooted in tradition, crafted for modern vitality. Discover your
            unique balance.
          </p>
          <div style={{ display: "flex", gap: "1rem" }}>
            <Camera
              size={20}
              style={{ cursor: "pointer", opacity: 0.8 }}
              className="hover-scale"
            />
            <Mail
              size={20}
              style={{ cursor: "pointer", opacity: 0.8 }}
              className="hover-scale"
            />
            <Globe
              size={20}
              style={{ cursor: "pointer", opacity: 0.8 }}
              className="hover-scale"
            />
          </div>
        </div>

        {/* Links Col 1 */}
        <div>
          <h4
            style={{
              color: "white",
              marginBottom: "1.5rem",
              fontSize: "1.2rem",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            Shop
          </h4>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            {[
              "All Products",
              "Dosha Oils",
              "Herbal Supplements",
              "Skincare",
              "Bundles",
            ].map((l) => (
              <li key={l}>
                <a
                  href="#"
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    transition: "color 0.3s ease",
                  }}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Links Col 2 */}
        <div>
          <h4
            style={{
              color: "white",
              marginBottom: "1.5rem",
              fontSize: "1.2rem",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            Learn
          </h4>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            {[
              "Find Your Dosha",
              "Ayurveda 101",
              "Journal",
              "Our Experts",
              "FAQ",
            ].map((l) => (
              <li key={l}>
                <a
                  href="#"
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    transition: "color 0.3s ease",
                  }}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Col */}
        <div style={{ flex: 1.5 }}>
          <h4
            style={{
              color: "white",
              marginBottom: "1.5rem",
              fontSize: "1.2rem",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            Newsletter
          </h4>
          <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "1.5rem" }}>
            Join our community for weekly wellness wisdom and exclusive offers.
          </p>

          {subscribed ? (
            <div
              style={{
                background: "rgba(255,255,255,0.1)",
                padding: "1rem",
                borderRadius: "8px",
                color: "var(--soft-mint)",
                border: "1px solid var(--soft-mint)",
                animation: "fadeIn 0.5s ease",
              }}
            >
              Thank you for subscribing!
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              style={{ position: "relative", display: "flex" }}
            >
              <input
                type="email"
                placeholder="Your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: "100%",
                  padding: "1rem 3.5rem 1rem 1.5rem",
                  borderRadius: "50px",
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "white",
                  outline: "none",
                  fontFamily: "inherit",
                }}
              />
              <button
                type="submit"
                style={{
                  position: "absolute",
                  right: "5px",
                  top: "5px",
                  bottom: "5px",
                  background: "var(--soft-mint)",
                  width: "40px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--primary-green)",
                }}
                className="hover-scale"
              >
                <ArrowRight size={18} />
              </button>
            </form>
          )}
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.1)",
          paddingTop: "2rem",
          textAlign: "center",
          color: "rgba(255,255,255,0.5)",
          fontSize: "0.9rem",
        }}
      >
        &copy; {new Date().getFullYear()} Ayurcare. All rights reserved.
      </div>
    </footer>
  );
}
