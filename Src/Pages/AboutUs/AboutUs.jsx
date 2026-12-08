import React from "react";
import "./AboutUs.css";

/* =========================================
ABOUT HERO
========================================= */

function AboutHero() {
return (
<section className="about-hero">

        <div className="about-container">

            <span className="about-label">
                GET TO KNOW GIVEAWAY
            </span>

            <h1>
                We Believe In The
                <span> Power Of Giving.</span>
            </h1>

            <p>
                A platform built around generosity, financial
                assistance and meaningful human connections.
                We believe that one act of kindness can create
                a lasting difference.
            </p>

            <div className="about-hero-buttons">

                <a href="#our-story" className="about-primary-btn">
                    Discover Our Story →
                </a>

                <a href="/#how-it-works" className="about-outline-btn">
                    How It Works
                </a>

            </div>

            <div className="about-hero-decoration">
                GIVEAWAY.
            </div>

        </div>

    </section>
);

}

/* =========================================
WHO WE ARE
========================================= */

function WhoWeAre() {
return (
<section className="about-who section-padding">

        <div className="about-container who-grid">

            <div className="who-visual">

                <div className="who-main-card">

                    <span className="who-heart">♡</span>

                    <h2>
                        Giving Creates
                        Possibilities.
                    </h2>

                    <p>
                        Because kindness becomes powerful
                        when people come together.
                    </p>

                    <div className="who-card-footer">
                        THE GIVEAWAY COMMUNITY
                    </div>

                </div>

                <div className="who-floating-card">
                    <span>✦</span>
                    <div>
                        <strong>One Community</strong>
                        <small>Many Possibilities</small>
                    </div>
                </div>

            </div>


            <div className="who-content">

                <span className="about-section-label">
                    WHO WE ARE
                </span>

                <h2>
                    Introducing
                    <span> GIVEAWAY.</span>
                </h2>

                <p>
                    GIVEAWAY is a financial assistance,
                    random giving and crowdfunding platform
                    designed to connect people through
                    generosity and opportunities to support
                    one another.
                </p>

                <p>
                    We are creating a digital environment
                    where individuals can participate in
                    giving, seek financial assistance and
                    discover opportunities to receive support.
                </p>

                <p>
                    Beyond individuals, GIVEAWAY also
                    creates opportunities for businesses,
                    brands and organizations to participate
                    in sponsored giving initiatives and
                    community-focused programmes.
                </p>

                <p>
                    Our belief is simple: generosity should
                    create opportunities, inspire hope and
                    encourage positive change.
                </p>

            </div>

        </div>

    </section>
);

}

/* =========================================
OUR STORY
========================================= */

function OurStory() {
return (
<section className="about-story section-padding" id="our-story">

        <div className="about-container">

            <div className="story-heading">

                <span className="about-section-label">
                    OUR STORY
                </span>

                <h2>
                    Built On A Simple
                    <span> But Powerful Idea.</span>
                </h2>

            </div>

            <div className="story-content">

                <div className="story-number">
                    OUR PURPOSE
                </div>

                <div className="story-text">

                    <p>
                        Every day, people face different
                        financial challenges. Some need
                        assistance to pursue their education.
                        Others need support for healthcare,
                        business development, family needs
                        or unexpected emergencies.
                    </p>

                    <p>
                        At the same time, there are individuals
                        and organizations willing to help,
                        support communities and make a
                        meaningful difference.
                    </p>

                    <p>
                        GIVEAWAY is built around bringing
                        these possibilities closer together
                        through a structured digital platform
                        for giving, financial assistance,
                        crowdfunding and sponsored blessings.
                    </p>

                    <p>
                        We want to encourage a culture where
                        generosity is accessible, participation
                        is meaningful and opportunities to
                        support others can be discovered
                        more easily.
                    </p>

                </div>

            </div>

        </div>

    </section>
);

}

/* =========================================
MISSION AND VISION
========================================= */

function MissionVision() {
return (
<section className="mission-vision section-padding">

        <div className="about-container mission-grid">

            <div className="mission-card">

                <div className="mv-icon">🎯</div>

                <span>OUR MISSION</span>

                <h2>
                    Making Generosity
                    More Accessible.
                </h2>

                <p>
                    Our mission is to create an accessible
                    and organized digital platform that
                    encourages giving, connects people to
                    financial assistance opportunities and
                    enables meaningful community support.
                </p>

            </div>


            <div className="vision-card">

                <div className="mv-icon">🌍</div>

                <span>OUR VISION</span>

                <h2>
                    A World Where
                    Kindness Creates Impact.
                </h2>

                <p>
                    Our vision is to build a trusted and
                    inclusive giving community where
                    individuals, businesses and organizations
                    can contribute to positive social impact
                    through generosity and collaboration.
                </p>

            </div>

        </div>

    </section>
);

}

/* =========================================
CORE VALUES
========================================= */

function CoreValues() {

const values = [
    {
        icon: "♡",
        title: "Generosity",
        description:
            "We believe in the power of giving and the positive difference it can make in people's lives."
    },
    {
        icon: "🔍",
        title: "Transparency",
        description:
            "We value clear communication, understandable processes and accountability."
    },
    {
        icon: "🤝",
        title: "Community",
        description:
            "We believe meaningful impact becomes possible when people work together."
    },
    {
        icon: "⚖️",
        title: "Fairness",
        description:
            "We aim to establish fair participation processes and consistent platform guidelines."
    },
    {
        icon: "🔐",
        title: "Responsibility",
        description:
            "We recognize the importance of protecting user information and handling platform activities responsibly."
    },
    {
        icon: "🌟",
        title: "Positive Impact",
        description:
            "We are committed to encouraging initiatives that create meaningful social value."
    }
];

return (
    <section className="core-values section-padding">

        <div className="about-container">

            <div className="about-heading">

                <span className="about-section-label">
                    WHAT GUIDES US
                </span>

                <h2>
                    Our Core
                    <span> Values.</span>
                </h2>

                <p>
                    These principles guide how we approach
                    our community, our platform and the
                    opportunities we create.
                </p>

            </div>


            <div className="values-grid">

                {values.map((value, index) => (

                    <div className="value-card" key={index}>

                        <div className="value-icon">
                            {value.icon}
                        </div>

                        <h3>{value.title}</h3>

                        <p>{value.description}</p>

                    </div>

                ))}

            </div>

        </div>

    </section>
);

}

/* =========================================
WHAT WE DO
========================================= */

function WhatWeDo() {

const services = [
    {
        icon: "🎁",
        title: "Random Giving",
        description:
            "Creating opportunities for unexpected acts of generosity through structured random giving initiatives."
    },
    {
        icon: "💜",
        title: "Financial Assistance",
        description:
            "Providing a platform where individuals can submit requests for financial assistance across different needs."
    },
    {
        icon: "🌱",
        title: "Crowdfunding",
        description:
            "Supporting organized fundraising initiatives that bring people together around genuine needs and causes."
    },
    {
        icon: "🏢",
        title: "Sponsored Blessings",
        description:
            "Creating opportunities for brands and organizations to sponsor giving initiatives and support communities."
    },
    {
        icon: "🤝",
        title: "Community Giving",
        description:
            "Encouraging individuals to participate in meaningful giving activities and support one another."
    },
    {
        icon: "🌍",
        title: "Social Impact",
        description:
            "Encouraging responsible initiatives that promote kindness, opportunity and positive community development."
    }
];

return (
    <section className="what-we-do section-padding">

        <div className="about-container">

            <div className="about-heading">

                <span className="about-section-label">
                    OUR PLATFORM
                </span>

                <h2>
                    What We
                    <span> Do.</span>
                </h2>

                <p>
                    GIVEAWAY brings different giving and
                    financial assistance opportunities
                    together in one digital environment.
                </p>

            </div>


            <div className="services-grid">

                {services.map((service, index) => (

                    <div className="service-card" key={index}>

                        <span className="service-icon">
                            {service.icon}
                        </span>

                        <h3>{service.title}</h3>

                        <p>{service.description}</p>

                    </div>

                ))}

            </div>

        </div>

    </section>
);

}

/* =========================================
WHO CAN PARTICIPATE
========================================= */

function WhoCanParticipate() {
return (
<section className="participation-section section-padding">

        <div className="about-container">

            <div className="about-heading">

                <span className="about-section-label">
                    EVERYONE HAS A ROLE
                </span>

                <h2>
                    Who Can Be Part
                    <span> Of GIVEAWAY?</span>
                </h2>

                <p>
                    Our platform is designed to accommodate
                    different participants with different
                    interests and purposes.
                </p>

            </div>


            <div className="participation-grid">

                <div className="participation-card">

                    <span>💝</span>

                    <h3>Individuals Who Want To Give</h3>

                    <p>
                        People who want to support others,
                        participate in giving initiatives
                        and contribute to meaningful causes.
                    </p>

                </div>


                <div className="participation-card">

                    <span>🙋</span>

                    <h3>Individuals Seeking Support</h3>

                    <p>
                        People who want to explore financial
                        assistance opportunities and submit
                        genuine requests for support.
                    </p>

                </div>


                <div className="participation-card">

                    <span>🏢</span>

                    <h3>Businesses And Organizations</h3>

                    <p>
                        Companies, brands, institutions
                        and organizations interested in
                        sponsoring giving initiatives.
                    </p>

                </div>


                <div className="participation-card">

                    <span>🌟</span>

                    <h3>Community Partners</h3>

                    <p>
                        Individuals and groups interested
                        in collaborating on responsible
                        community-focused initiatives.
                    </p>

                </div>

            </div>

        </div>

    </section>
);

}

/* =========================================
OUR COMMITMENT
========================================= */

function OurCommitment() {
return (
<section className="commitment-section section-padding">

        <div className="about-container commitment-grid">

            <div className="commitment-content">

                <span className="about-section-label">
                    OUR COMMITMENT
                </span>

                <h2>
                    Building With
                    <span> Responsibility.</span>
                </h2>

                <p>
                    We understand that a platform involving
                    financial assistance and giving requires
                    responsibility, clear guidelines and
                    appropriate safeguards.
                </p>

                <p>
                    Our commitment is to continually work
                    towards improving the platform experience,
                    communicating participation requirements
                    and establishing responsible processes
                    for platform activities.
                </p>

                <ul>

                    <li>✓ Clear participation guidelines</li>

                    <li>✓ Responsible handling of user information</li>

                    <li>✓ Transparent platform communication</li>

                    <li>✓ Appropriate review processes</li>

                    <li>✓ Continuous platform improvement</li>

                </ul>

            </div>


            <div className="commitment-visual">

                <div className="commitment-symbol">
                    ♡
                </div>

                <h3>
                    Trust Is Built.
                    Kindness Is Shared.
                    Impact Is Created.
                </h3>

                <span>GIVEAWAY.</span>

            </div>

        </div>

    </section>
);

}

/* =========================================
CORPORATE PARTNERSHIPS
========================================= */

function Partnerships() {
return (
<section className="about-partnership section-padding">

        <div className="about-container partnership-content">

            <span className="about-section-label">
                PARTNER WITH US
            </span>

            <h2>
                Together, We Can
                <span> Make A Bigger Difference.</span>
            </h2>

            <p>
                We welcome opportunities to collaborate with
                businesses, brands, institutions and organizations
                interested in supporting meaningful giving
                initiatives and community-focused programmes.
            </p>

            <a
                href="partnership.html"
                className="about-primary-btn"
            >
                Explore Partnership Opportunities →
            </a>

        </div>

    </section>
);

}

/* =========================================
FINAL CALL TO ACTION
========================================= */

function AboutCTA() {
return (
<section className="about-cta">

        <div className="about-container">

            <span className="about-label">
                YOUR JOURNEY STARTS HERE
            </span>

            <h2>
                Be Part Of Something
                <span> Bigger Than Yourself.</span>
            </h2>

            <p>
                Whether you want to give, receive support
                or collaborate with us, there is a place
                for you in the GIVEAWAY community.
            </p>

            <div className="about-cta-buttons">

                <a href="register.html" className="about-primary-btn">
                    Join GIVEAWAY →
                </a>

                <a href="contact.html" className="about-outline-btn">
                    Contact Our Team
                </a>

            </div>

        </div>

    </section>
);

}

/* =========================================
ABOUT FOOTER
========================================= */

function AboutFooter() {
return (
<footer className="about-footer">

        <div className="about-container about-footer-content">

            <div>
                <a href="/" className="about-footer-logo">
                    GIVE<span>AWAY</span><small>.</small>
                </a>

                <p>
                    Give a Little. Receive Unexpectedly.
                    Change Someone's Life.
                </p>
            </div>


            <div className="about-footer-links">

                <h4>Explore</h4>

                <a href="/">Home</a>
                <a href="/#how-it-works">How It Works</a>
                <a href="/#blessings">Random Blessings</a>
                <a href="/#sponsored">Sponsored Blessings</a>

            </div>


            <div className="about-footer-links">

                <h4>Company</h4>

                <a href="/about">About Us</a>
                <a href="/contact">Contact Us</a>
                <a href="/partnership">Partnerships</a>
                <a href="/faq">FAQs</a>

            </div>


            <div className="about-footer-links">

                <h4>Legal</h4>

                <a href="/privacy">Privacy Policy</a>
                <a href="/terms">Terms & Conditions</a>
                <a href="/guidelines">Community Guidelines</a>

            </div>

        </div>


        <div className="about-footer-bottom">

            <div className="about-container">

                <p>
                    © {new Date().getFullYear()} GIVEAWAY.
                    All Rights Reserved.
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
MAIN ABOUT PAGE
========================================= */

export default function About() {

return (
    <>

        <AboutHero />

        <WhoWeAre />

        <OurStory />

        <MissionVision />

        <CoreValues />

        <WhatWeDo />

        <WhoCanParticipate />

        <OurCommitment />

        <Partnerships />

        <AboutCTA />

        <AboutFooter />

    </>
);

}
