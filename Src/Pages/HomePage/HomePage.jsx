import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";


/* =========================================
   HEADER / NAVIGATION
========================================= */

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="header">
            <div className="container nav-container">

                <a href="index.html" className="logo">
                    GIVE<span>AWAY</span><small>.</small>
                </a>

                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                    aria-controls="navMenu"
                >
                    {menuOpen ? "✕" : "☰"}
                </button>

                <nav
                    className={`nav-menu ${menuOpen ? "show" : ""}`}
                    id="navMenu"
                >

                    <a href="#home" className="active" onClick={closeMenu}>
                        Home
                    </a>

                    <a href="#about" onClick={closeMenu}>
                        About Us
                    </a>

                    <a href="#how-it-works" onClick={closeMenu}>
                        How It Works
                    </a>

                    <a href="#blessings" onClick={closeMenu}>
                        Random Blessings
                    </a>

                    <a href="#sponsored" onClick={closeMenu}>
                        Sponsored Blessings
                    </a>

                    <a href="#contact" onClick={closeMenu}>
                        Contact
                    </a>

                    <div className="nav-buttons">

                        <Link to="/login" className="login-btn">
                            Login
                        </Link>

                        <Link to="/register" className="register-btn">
                            Get Started
                        </Link>

                    </div>

                </nav>

            </div>
        </header>
    );
}


/* =========================================
   HERO SECTION
========================================= */

function Hero() {
    return (
        <section className="hero" id="home">

            <div className="container hero-container">

                <div className="hero-content">

                    <span className="section-label">
                        A LITTLE KINDNESS. A BIGGER IMPACT.
                    </span>

                    <h1>
                        One Act of Giving
                        Can <span>Change Everything.</span>
                    </h1>

                    <p>
                        Welcome to GIVEAWAY — a platform where generosity
                        meets opportunity. Give when you can, receive when
                        you need support, and become part of something
                        bigger than yourself.
                    </p>

                    <div className="hero-buttons">

                        <Link
                            to="/register?type=giver"
                            className="primary-btn"
                        >
                            Give Money →
                        </Link>

                        <Link
                            to="/register?type=receiver"
                            className="secondary-btn"
                        >
                            Receive Support
                        </Link>

                    </div>

                    <div className="hero-trust">

                        <div className="trust-icon">✓</div>

                        <p>
                            Built around kindness, transparency
                            and meaningful impact.
                        </p>

                    </div>

                </div>


                <div className="hero-visual">

                    <div className="hero-card main-card">

                        <div className="card-top">
                            <span>THE POWER OF GIVING</span>
                            <span className="gold-star">✦</span>
                        </div>

                        <div className="hero-symbol">
                            ♡
                        </div>

                        <h2>
                            Your Kindness
                            Could Be Someone's
                            Answer.
                        </h2>

                        <p>
                            A little support can make a meaningful
                            difference in someone's life.
                        </p>

                        <div className="card-bottom">
                            <span>GIVEAWAY COMMUNITY</span>
                            <span>01 / 01</span>
                        </div>

                    </div>

                    <div className="floating-card floating-card-one">

                        <span>✦</span>

                        <div>
                            <strong>Give Freely</strong>
                            <small>Spread kindness</small>
                        </div>

                    </div>

                    <div className="floating-card floating-card-two">

                        <span>♡</span>

                        <div>
                            <strong>Receive Support</strong>
                            <small>Find new hope</small>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}


/* =========================================
   TRUST STRIP
========================================= */

function TrustStrip() {

    const items = [
        "Generosity",
        "Transparency",
        "Community",
        "Positive Impact"
    ];

    return (
        <section className="trust-strip">

            <div className="container trust-strip-content">

                {items.map((item, index) => (
                    <div key={index}>
                        ✦ {item}
                    </div>
                ))}

            </div>

        </section>
    );
}


/* =========================================
   ABOUT SECTION
========================================= */

function About() {
    return (
        <section className="about-section section-padding" id="about">

            <div className="container about-container">

                <div className="about-visual">

                    <div className="about-box">

                        <span className="about-heart">♡</span>

                        <h3>
                            Giving Is More
                            Than Money.
                        </h3>

                        <p>
                            It is about showing up for someone when
                            they need it most.
                        </p>

                        <span className="about-decoration">
                            GIVEAWAY.
                        </span>

                    </div>

                </div>


                <div className="about-content">

                    <span className="section-label">
                        WHO WE ARE
                    </span>

                    <h2>
                        Making Generosity
                        <span> More Meaningful.</span>
                    </h2>

                    <p>
                        GIVEAWAY is a financial assistance and social
                        impact platform designed to create opportunities
                        for people to give and receive support.
                    </p>

                    <p>
                        We believe that kindness should have no boundaries.
                        Through random giving, financial assistance and
                        sponsored blessings, we are building a community
                        where people can make a difference in one another's
                        lives.
                    </p>

                    <a href="about.html" className="text-link">
                        Discover Our Story →
                    </a>

                </div>

            </div>

        </section>
    );
}


/* =========================================
   HOW IT WORKS
========================================= */

function HowItWorks() {

    const steps = [
        {
            icon: "👤",
            title: "Create Your Account",
            description:
                "Register on GIVEAWAY and set up your personal account to get started."
        },
        {
            icon: "♡",
            title: "Choose Your Purpose",
            description:
                "Participate as someone who wants to give or someone seeking financial assistance."
        },
        {
            icon: "✦",
            title: "Get Involved",
            description:
                "Explore giving opportunities, assistance programmes and sponsored blessings."
        },
        {
            icon: "🤝",
            title: "Make An Impact",
            description:
                "Become part of a community built on generosity, hope and meaningful support."
        }
    ];

    return (
        <section className="how-section section-padding" id="how-it-works">

            <div className="container">

                <div className="section-heading">

                    <span className="section-label">
                        SIMPLE. MEANINGFUL. IMPACTFUL.
                    </span>

                    <h2>
                        How <span>GIVEAWAY</span> Works
                    </h2>

                    <p>
                        Getting involved is simple. Choose how you want
                        to participate and become part of the movement.
                    </p>

                </div>


                <div className="steps-grid">

                    {steps.map((step, index) => (

                        <div className="step-card" key={index}>

                            <div className="step-number">
                                {String(index + 1).padStart(2, "0")}
                            </div>

                            <div className="step-icon">
                                {step.icon}
                            </div>

                            <h3>{step.title}</h3>

                            <p>{step.description}</p>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}


/* =========================================
   RANDOM BLESSINGS
========================================= */

function Blessings() {

    const blessings = [
        {
            icon: "🎁",
            tag: "RANDOM GIVING",
            title: "Unexpected Blessings",
            description:
                "Opportunities for people to experience the joy of receiving unexpected support.",
            link: "random-blessings.html",
            linkText: "Explore Opportunities →"
        },
        {
            icon: "💜",
            tag: "COMMUNITY SUPPORT",
            title: "Give Someone Hope",
            description:
                "Become part of a giving community committed to making a positive difference.",
            link: "give.html",
            linkText: "Become A Giver →",
            featured: true
        },
        {
            icon: "🌟",
            tag: "FINANCIAL ASSISTANCE",
            title: "Find Support",
            description:
                "Explore opportunities to request assistance when you need a helping hand.",
            link: "assistance.html",
            linkText: "Request Assistance →"
        }
    ];

    return (
        <section className="blessings-section section-padding" id="blessings">

            <div className="container">

                <div className="section-heading">

                    <span className="section-label">
                        RANDOM ACTS OF KINDNESS
                    </span>

                    <h2>
                        Discover Random <span>Blessings</span>
                    </h2>

                    <p>
                        Sometimes, a little unexpected kindness
                        is all someone needs.
                    </p>

                </div>


                <div className="blessing-grid">

                    {blessings.map((item, index) => (

                        <div
                            className={`blessing-card ${item.featured ? "featured" : ""}`}
                            key={index}
                        >

                            <div className="blessing-icon">
                                {item.icon}
                            </div>

                            <span className="card-tag">
                                {item.tag}
                            </span>

                            <h3>{item.title}</h3>

                            <p>{item.description}</p>

                            <a href={item.link}>
                                {item.linkText}
                            </a>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}


/* =========================================
   SPONSORED BLESSINGS
========================================= */

function SponsoredBlessings() {
    return (
        <section
            className="sponsored-section section-padding"
            id="sponsored"
        >

            <div className="container sponsored-container">

                <div className="sponsored-content">

                    <span className="section-label">
                        CORPORATE SOCIAL IMPACT
                    </span>

                    <h2>
                        A Bigger Platform
                        For <span>Bigger Kindness.</span>
                    </h2>

                    <p>
                        GIVEAWAY provides an opportunity for businesses,
                        brands, organizations and individuals to support
                        meaningful causes through sponsored giving initiatives.
                    </p>

                    <p>
                        Create campaigns, support communities and
                        become part of a movement that makes generosity
                        more visible.
                    </p>

                    <a
                        href="sponsored-blessings.html"
                        className="primary-btn"
                    >
                        Explore Sponsored Blessings →
                    </a>

                </div>


                <div className="sponsored-visual">

                    <div className="sponsored-card">

                        <span className="sponsored-star">✦</span>

                        <h3>
                            Your Brand.
                            Your Impact.
                            Their Hope.
                        </h3>

                        <p>
                            Together, we can make generosity go further.
                        </p>

                        <div className="sponsored-footer">
                            GIVEAWAY PARTNERSHIP
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}


/* =========================================
   ASSISTANCE CATEGORIES
========================================= */

function Categories() {

    const categories = [
        {
            icon: "🎓",
            title: "Education",
            description: "Support for educational needs and opportunities.",
            type: "education"
        },
        {
            icon: "🏥",
            title: "Medical Support",
            description: "Assistance with medical-related financial needs.",
            type: "medical"
        },
        {
            icon: "💼",
            title: "Small Business",
            description: "Support for entrepreneurial ideas and growth.",
            type: "business"
        },
        {
            icon: "🏠",
            title: "Family Support",
            description: "Help with essential family and household needs.",
            type: "family"
        },
        {
            icon: "🆘",
            title: "Emergency Needs",
            description: "Assistance for urgent and unexpected situations.",
            type: "emergency"
        },
        {
            icon: "✨",
            title: "Other Needs",
            description: "Support for other genuine financial assistance needs.",
            type: "other"
        }
    ];

    return (
        <section className="categories-section section-padding">

            <div className="container">

                <div className="section-heading">

                    <span className="section-label">
                        SUPPORT THAT MATTERS
                    </span>

                    <h2>
                        Different Needs. <span>One Community.</span>
                    </h2>

                    <p>
                        Financial assistance can make a difference
                        in different areas of everyday life.
                    </p>

                </div>


                <div className="categories-grid">

                    {categories.map((category, index) => (

                        <a
                            href={`assistance.html?category=${category.type}`}
                            className="category-card"
                            key={index}
                        >

                            <span>{category.icon}</span>

                            <h3>{category.title}</h3>

                            <p>{category.description}</p>

                        </a>

                    ))}

                </div>

            </div>

        </section>
    );
}


/* =========================================
   RECENT BLESSINGS
========================================= */

function RecentBlessings() {
    return (
        <section className="recent-section section-padding">

            <div className="container">

                <div className="section-heading">

                    <span className="section-label">
                        COMMUNITY STORIES
                    </span>

                    <h2>
                        Every Act Of Giving <span>Matters.</span>
                    </h2>

                    <p>
                        Real stories and verified updates from the
                        GIVEAWAY community will appear here.
                    </p>

                </div>


                <div className="recent-placeholder">

                    <div className="placeholder-icon">♡</div>

                    <h3>Something Meaningful Is Coming.</h3>

                    <p>
                        Community giving activities and published
                        assistance updates will be displayed here
                        as they become available.
                    </p>

                    <a href="register.html" className="text-link">
                        Join The Community →
                    </a>

                </div>

            </div>

        </section>
    );
}


/* =========================================
   WHY CHOOSE US
========================================= */

function WhyChooseUs() {

    const reasons = [
        {
            icon: "🔐",
            title: "Account Security",
            description:
                "We aim to protect user accounts and personal information through appropriate security measures."
        },
        {
            icon: "🤝",
            title: "Community Driven",
            description:
                "Connect with people who believe that generosity can create positive change."
        },
        {
            icon: "📋",
            title: "Transparent Processes",
            description:
                "Clear platform guidelines and properly communicated assistance processes."
        },
        {
            icon: "🌍",
            title: "Positive Impact",
            description:
                "Encourage a culture of kindness that reaches individuals and communities."
        }
    ];

    return (
        <section className="why-section section-padding">

            <div className="container">

                <div className="section-heading">

                    <span className="section-label">
                        THE GIVEAWAY DIFFERENCE
                    </span>

                    <h2>
                        Why Be Part Of <span>GIVEAWAY?</span>
                    </h2>

                    <p>
                        We want to make giving and receiving support
                        more accessible, organized and meaningful.
                    </p>

                </div>


                <div className="why-grid">

                    {reasons.map((reason, index) => (

                        <div className="why-card" key={index}>

                            <span>{reason.icon}</span>

                            <h3>{reason.title}</h3>

                            <p>{reason.description}</p>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}


/* =========================================
   TESTIMONIALS
========================================= */

function Testimonials() {
    return (
        <section className="testimonials-section section-padding">

            <div className="container">

                <div className="section-heading">

                    <span className="section-label">
                        COMMUNITY VOICES
                    </span>

                    <h2>
                        Stories That <span>Inspire.</span>
                    </h2>

                    <p>
                        Genuine experiences from GIVEAWAY users
                        will be published here with their permission.
                    </p>

                </div>


                <div className="testimonial-placeholder">

                    <span>♡</span>

                    <h3>Your Story Could Inspire Someone.</h3>

                    <p>
                        We look forward to sharing authentic stories
                        of kindness, generosity and positive impact
                        from our growing community.
                    </p>

                </div>

            </div>

        </section>
    );
}


/* =========================================
   CALL TO ACTION
========================================= */

function CallToAction() {
    return (
        <section className="cta-section">

            <div className="container cta-content">

                <span className="section-label">
                    BE PART OF SOMETHING MEANINGFUL
                </span>

                <h2>
                    Someone's Tomorrow
                    Could Be Better <span>Because Of You.</span>
                </h2>

                <p>
                    Whether you want to give, receive support or
                    partner with us, your journey starts here.
                </p>

                <div className="cta-buttons">

                    <a href="register.html" className="cta-primary">
                        Join GIVEAWAY →
                    </a>

                    <a href="about.html" className="cta-secondary">
                        Learn More
                    </a>

                </div>

            </div>

        </section>
    );
}


/* =========================================
   CONTACT SECTION
========================================= */

function Contact() {
    return (
        <section className="contact-section section-padding" id="contact">

            <div className="container contact-container">

                <div className="contact-content">

                    <span className="section-label">
                        WE ARE HERE TO HELP
                    </span>

                    <h2>
                        Let's <span>Connect.</span>
                    </h2>

                    <p>
                        Have a question, partnership proposal or need
                        assistance navigating the platform?
                        We would love to hear from you.
                    </p>

                </div>


                <div className="contact-card">

                    <div className="contact-item">

                        <span>✉</span>

                        <div>
                            <h4>Email Support</h4>
                            <p>Contact our official support team.</p>
                        </div>

                    </div>


                    <div className="contact-item">

                        <span>🤝</span>

                        <div>
                            <h4>Business Partnerships</h4>
                            <p>Explore opportunities to work with us.</p>
                        </div>

                    </div>


                    <div className="contact-item">

                        <span>💬</span>

                        <div>
                            <h4>General Enquiries</h4>
                            <p>We welcome your questions and feedback.</p>
                        </div>

                    </div>


                    <a href="contact.html" className="primary-btn contact-btn">
                        Contact Us →
                    </a>

                </div>

            </div>

        </section>
    );
}


/* =========================================
   FOOTER
========================================= */

function Footer() {

    const year = new Date().getFullYear();

    return (
        <footer className="footer">

            <div className="container footer-container">


                <div className="footer-brand">

                    <a href="index.html" className="logo footer-logo">
                        GIVE<span>AWAY</span><small>.</small>
                    </a>

                    <p>
                        Give a Little. Receive Unexpectedly.
                        Change Someone's Life.
                    </p>

                    <div className="footer-socials">

                        <a href="#" aria-label="Facebook">f</a>

                        <a href="#" aria-label="Instagram">ig</a>

                        <a href="#" aria-label="X">𝕏</a>

                        <a href="#" aria-label="LinkedIn">in</a>

                    </div>

                </div>


                <div className="footer-links">

                    <h3>Platform</h3>

                    <a href="index.html">Home</a>

                    <a href="about.html">About Us</a>

                    <a href="#how-it-works">How It Works</a>

                    <a href="random-blessings.html">Random Blessings</a>

                    <a href="sponsored-blessings.html">Sponsored Blessings</a>

                </div>


                <div className="footer-links">

                    <h3>Get Involved</h3>

                    <a href="give.html">Give Money</a>

                    <a href="assistance.html">Request Assistance</a>

                    <a href="partnership.html">Become A Partner</a>

                    <a href="register.html">Create Account</a>

                    <a href="login.html">Login</a>

                </div>


                <div className="footer-links">

                    <h3>Information</h3>

                    <a href="contact.html">Contact Us</a>

                    <a href="faq.html">FAQs</a>

                    <a href="privacy.html">Privacy Policy</a>

                    <a href="terms.html">Terms & Conditions</a>

                    <a href="guidelines.html">Community Guidelines</a>

                </div>

            </div>


            <div className="footer-bottom">

                <div className="container footer-bottom-content">

                    <p>
                        © {year} GIVEAWAY. All Rights Reserved.
                    </p>

                    <p>
                        Built On The Power Of Generosity. ♡
                    </p>

                </div>

            </div>

        </footer>
    );
}


/* =========================================
   MAIN APP COMPONENT
========================================= */

function HomePage() {

    return (
        <>
            <Header />

            <main>

                <Hero />

                <TrustStrip />

                <About />

                <HowItWorks />

                <Blessings />

                <SponsoredBlessings />

                <Categories />

                <RecentBlessings />

                <WhyChooseUs />

                <Testimonials />

                <CallToAction />

                <Contact />

            </main>

            <Footer />
        </>
    );
}

export default HomePage;
