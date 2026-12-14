import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="bg-background min-h-screen text-foreground">
      <Navbar />
      <PageHero
        centered
        badge="Error 404 · Signal lost"
        form="globe"
        color="coral"
        title={<>This page drifted <span className="text-primary">out of orbit.</span></>}
        lead={`Nothing lives at ${location.pathname}. The link may be old, or the page may have moved.`}
        actions={<>
          <Link to="/" className="kinetic-button is-primary" data-magnetic="0.2">Return home →</Link>
          <Link to="/get-help" className="kinetic-button">Get help</Link>
        </>}
      />
      <Footer />
    </div>
  );
};

export default NotFound;
