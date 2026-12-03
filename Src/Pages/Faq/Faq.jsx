import React, { useState } from "react";
import "./FAQ.css";

const faqCategories = [
  {
    title: "About GIVEAWAY",
    questions: [
      {
        question: "What is GIVEAWAY?",
        answer:
          "GIVEAWAY is a digital platform designed to connect people seeking assistance with individuals, businesses, and organizations interested in supporting others through structured giving and community-focused initiatives."
      },
      {
        question: "What is the purpose of GIVEAWAY?",
        answer:
          "Our goal is to make generosity more accessible by creating opportunities for financial assistance, random giving, sponsored initiatives, and meaningful community support."
      },
      {
        question: "Who can use GIVEAWAY?",
        answer:
          "Individuals, potential supporters, businesses, and eligible organizations may participate, subject to the platform's registration requirements, policies, and applicable eligibility conditions."
      },
      {
        question: "Is GIVEAWAY available to everyone?",
        answer:
          "Availability and participation may depend on your location, applicable laws, platform requirements, and the services officially made available in your region."
      }
    ]
  },
  {
    title: "Account Registration",
    questions: [
      {
        question: "How do I create a GIVEAWAY account?",
        answer:
          "Visit the registration page and provide the requested information. You will need to follow the account creation instructions and complete any required verification steps."
      },
      {
        question: "Is registration free?",
        answer:
          "Any applicable registration fees or charges will be clearly communicated through the official platform. Do not make payments to individuals claiming to represent GIVEAWAY without official confirmation."
      },
      {
        question: "Can I change my account information?",
        answer:
          "Account information may be updated through the available profile settings, subject to applicable verification and security requirements."
      },
      {
        question: "What should I do if I forget my password?",
        answer:
          "Use the password recovery option on the login page, if available, and follow the instructions to regain access to your account."
      }
    ]
  },
  {
    title: "Financial Assistance",
    questions: [
      {
        question: "How can I request financial assistance?",
        answer:
          "Eligible users will be able to submit an assistance request through the designated section of the platform when that functionality is available. You may be required to provide relevant information about your circumstances and needs."
      },
      {
        question: "Is financial assistance guaranteed?",
        answer:
          "No. Creating an account or submitting an assistance request does not guarantee that you will receive financial assistance. Requests are subject to applicable requirements, review procedures, available resources, and platform policies."
      },
      {
        question: "How are assistance requests reviewed?",
        answer:
          "Requests may be assessed using the eligibility requirements and review procedures established by GIVEAWAY. Additional information or verification may be requested where necessary."
      },
      {
        question: "How much financial assistance can I receive?",
        answer:
          "There is no universal amount that applies to every request. Any assistance amount will depend on the relevant initiative, available resources, eligibility conditions, and applicable terms."
      },
      {
        question: "Can I submit more than one assistance request?",
        answer:
          "The number of requests permitted will depend on the rules of the relevant assistance programme. Users must provide accurate information and avoid duplicate or misleading submissions."
      }
    ]
  },
  {
    title: "Random Giving",
    questions: [
      {
        question: "What is Random Giving?",
        answer:
          "Random Giving is a giving initiative intended to create opportunities for unexpected acts of generosity. Its selection process, eligibility requirements, participation rules, and any applicable conditions will be published before participation."
      },
      {
        question: "How can I participate in Random Giving?",
        answer:
          "Where the initiative is available, eligible registered users may participate by following the official instructions and conditions published for that activity."
      },
      {
        question: "How are recipients selected?",
        answer:
          "Recipient selection will follow the specific rules and procedures published for each Random Giving activity. Do not assume that participation guarantees selection."
      },
      {
        question: "Do I need to pay to receive a Random Giving benefit?",
        answer:
          "Never pay an unofficial individual or account to claim a supposed benefit. Any legitimate fees, if applicable to a particular initiative, must be clearly disclosed through official platform channels."
      }
    ]
  },
  {
    title: "Sponsored Blessings",
    questions: [
      {
        question: "What are Sponsored Blessings?",
        answer:
          "Sponsored Blessings are intended to provide opportunities for businesses, organizations, and other sponsors to support selected giving initiatives or community-focused activities through the platform."
      },
      {
        question: "Who can sponsor a blessing?",
        answer:
          "Businesses, brands, institutions, and eligible individuals may explore sponsorship opportunities, subject to the platform's approval process and applicable partnership terms."
      },
      {
        question: "How can my business become a sponsor?",
        answer:
          "Interested businesses can contact the GIVEAWAY team through the official partnership or contact channels to discuss potential sponsorship arrangements."
      },
      {
        question: "Can sponsors choose the type of initiative they support?",
        answer:
          "Sponsorship arrangements may depend on the nature of the initiative, the sponsor's objectives, and the terms agreed upon with GIVEAWAY."
      }
    ]
  },
  {
    title: "Giving and Donations",
    questions: [
      {
        question: "How can I support someone on GIVEAWAY?",
        answer:
          "Where giving functionality is available, users can explore eligible requests or initiatives and follow the official instructions to contribute."
      },
      {
        question: "Can businesses and organizations contribute?",
        answer:
          "Yes. Businesses and organizations can explore opportunities to participate in approved giving initiatives, community support programmes, and sponsorship arrangements."
      },
      {
        question: "Can I get a refund after making a contribution?",
        answer:
          "Refund eligibility will depend on the applicable payment, contribution, and refund policies for the specific transaction. Review the relevant terms before making a contribution."
      }
    ]
  },
  {
    title: "Security and Privacy",
    questions: [
      {
        question: "How does GIVEAWAY protect my information?",
        answer:
          "GIVEAWAY is committed to handling user information responsibly. Information handling practices, security measures, and user rights will be explained in the platform's Privacy Policy."
      },
      {
        question: "Will my personal information be shared?",
        answer:
          "Personal information should only be processed or shared in accordance with the platform's Privacy Policy, applicable legal requirements, and relevant service arrangements."
      },
      {
        question: "How can I report suspicious activity?",
        answer:
          "Contact the official GIVEAWAY support team through the available contact channels. Include relevant details about the suspicious activity, but do not share your password or other confidential security information."
      },
      {
        question: "How do I protect my account?",
        answer:
          "Use a strong, unique password, keep your login details private, avoid suspicious links, and access GIVEAWAY through its official website."
      }
    ]
  },
  {
    title: "Partnerships and Support",
    questions: [
      {
        question: "Can my company partner with GIVEAWAY?",
        answer:
          "Yes. Companies and organizations interested in sponsorship, corporate giving, or community initiatives can contact the team to discuss potential partnerships."
      },
      {
        question: "How can I contact GIVEAWAY?",
        answer:
          "You can use the official Contact Us page to submit general enquiries, account-related questions, technical issues, and partnership enquiries."
      },
      {
        question: "How do I close my account?",
        answer:
          "You can contact the support team to request account closure. Requests will be handled according to the platform's account management policies and applicable legal requirements."
      }
    ]
  }
];

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState("About GIVEAWAY");
  const [openQuestion, setOpenQuestion] = useState(0);
  const [search, setSearch] = useState("");

  const toggleQuestion = (index) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  const currentCategory = faqCategories.find(
    (category) => category.title === activeCategory
  );

  const filteredQuestions = currentCategory.questions
    .map((item, index) => ({ ...item, originalIndex: index }))
    .filter((item) =>
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="faq-page">

      {/* HERO */}
      <section className="faq-hero">
        <div className="faq-container">

          <span className="faq-hero-label">HELP & SUPPORT CENTRE</span>

          <h1>
            Frequently Asked <span>Questions.</span>
          </h1>

          <p>
            Find answers to common questions about GIVEAWAY,
            account registration, financial assistance, giving,
            sponsorships, and more.
          </p>

          <a href="#faq-content" className="faq-hero-btn">
            Explore FAQs ↓
          </a>

        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="faq-intro">
        <div className="faq-container">
          <span className="faq-small-label">WE'RE HERE TO HELP</span>

          <h2>How Can We Assist You?</h2>

          <p>
            We've organized helpful information into categories
            to make it easier for you to find what you're looking for.
          </p>
        </div>
      </section>

      {/* FAQ CONTENT */}
      <section className="faq-content-section" id="faq-content">
        <div className="faq-container">

          <div className="faq-search-box">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search questions and answers..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setOpenQuestion(null);
              }}
            />
          </div>

          <div className="faq-layout">

            {/* CATEGORY MENU */}
            <aside className="faq-sidebar">
              <h3>Browse Categories</h3>

              {faqCategories.map((category) => (
                <button
                  key={category.title}
                  className={
                    activeCategory === category.title
                      ? "faq-category active"
                      : "faq-category"
                  }
                  onClick={() => {
                    setActiveCategory(category.title);
                    setOpenQuestion(0);
                    setSearch("");
                  }}
                >
                  <span>{category.title}</span>
                  <span>›</span>
                </button>
              ))}
            </aside>

            {/* QUESTIONS */}
            <div className="faq-questions">

              <div className="faq-category-heading">
                <span className="faq-small-label">HELP CENTRE</span>
                <h2>{activeCategory}</h2>
                <p>
                  Find answers to questions about {activeCategory.toLowerCase()}.
                </p>
              </div>

              {filteredQuestions.length > 0 ? (
                filteredQuestions.map((item, index) => (
                  <div
                    className={
                      openQuestion === item.originalIndex
                        ? "faq-item open"
                        : "faq-item"
                    }
                    key={item.question}
                  >
                    <button
                      className="faq-question"
                      onClick={() => toggleQuestion(item.originalIndex)}
                      aria-expanded={openQuestion === item.originalIndex}
                    >
                      <span>{item.question}</span>
                      <span className="faq-toggle">
                        {openQuestion === item.originalIndex ? "−" : "+"}
                      </span>
                    </button>

                    {openQuestion === item.originalIndex && (
                      <div className="faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="faq-no-results">
                  <h3>No matching questions found.</h3>
                  <p>
                    Try another search term or explore a different category.
                  </p>
                </div>
              )}

            </div>

          </div>
        </div>
      </section>

      {/* SUPPORT CTA */}
      <section className="faq-support">
        <div className="faq-container">

          <div className="faq-support-icon">?</div>

          <span>STILL NEED HELP?</span>

          <h2>Couldn't Find Your Answer?</h2>

          <p>
            Our Contact Us page is available for additional enquiries
            and support requests.
          </p>

          <a href="/contact" className="faq-support-btn">
            Contact Our Team →
          </a>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="faq-footer">
        <div className="faq-container faq-footer-content">

          <div>
            <h2>GIVEAWAY<span>.</span></h2>
            <p>
              Building a community where generosity creates
              opportunities and hope.
            </p>
          </div>

          <div className="faq-footer-links">
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/how-it-works">How It Works</a>
            <a href="/contact">Contact Us</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
          </div>

        </div>

        <div className="faq-footer-bottom">
          © {new Date().getFullYear()} GIVEAWAY. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default FAQ;
