"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="medium"
        sizing="largeSmall"
        background="noise"
        cardStyle="subtle-shadow"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Metrics",
          id: "#metrics",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Blog",
          id: "#blog",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Crunchbase"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="Discover the companies and investors shaping tomorrow"
      description="Access verified data on millions of companies, investors, and funding rounds. Make smarter business decisions with the world's most trusted startup database."
      buttons={[
        {
          text: "Start Your Free Search",
          href: "#",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/pensive-man-office_23-2147669292.jpg?_wi=1",
          imageAlt: "Digital dashboard with business intelligence",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cool-background-blank-wallpaper-place-your-concept_1194-641481.jpg?_wi=1",
          imageAlt: "Abstract global data network",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-holding-tablet_23-2149105728.jpg?_wi=1",
          imageAlt: "Crunchbase company profile on screen",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-statistics-presentation-with-arrow_23-2149023754.jpg",
          imageAlt: "Financial growth chart",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/network-links-global-graphic-design_53876-13850.jpg",
          imageAlt: "Business professionals collaborating around data",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/world-with-hand-drawn-icons_1134-404.jpg",
          imageAlt: "Stylized world map with startup hubs",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Your Edge in the Global Startup Ecosystem"
      description="Crunchbase is more than just data; it's a strategic partner for navigating the complex world of startups and investments. We provide comprehensive, verified information to help you identify opportunities, understand market dynamics, and make informed decisions that drive growth and innovation."
      buttons={[
        {
          text: "Learn More About Us",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/person-office-analyzing-checking-finance-graphs_23-2150377142.jpg"
      imageAlt="Abstract data flowing into a Crunchbase logo"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Deal Sourcing & Intelligence",
          description: "Identify high-potential companies and investment targets with our advanced search filters and comprehensive company profiles.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/top-view-businesspeople-working-with-icons-painted-table_1134-100.jpg",
            imageAlt: "Company search on a smartphone",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/person-looking-finance-graphs_52683-116604.jpg",
            imageAlt: "Investment dashboard on a smartphone",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/pensive-man-office_23-2147669292.jpg?_wi=2",
          imageAlt: "company search app ui",
        },
        {
          title: "Market & Competitive Analysis",
          description: "Gain a deep understanding of market trends, track competitor activity, and discover new sectors to inform your strategy.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/people-hangout-together-coffee-shop_53876-13958.jpg",
            imageAlt: "Competitor analysis on a tablet",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-business-concept_53876-33533.jpg",
            imageAlt: "Fundraising tracker on a tablet",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/cool-background-blank-wallpaper-place-your-concept_1194-641481.jpg?_wi=2",
          imageAlt: "company search app ui",
        },
        {
          title: "Strategic Partnerships & Growth",
          description: "Find ideal partners for collaboration, identify acquisition targets, and leverage competitive intelligence for business development.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/side-view-smiley-man-with-tablet-outdoors_23-2148230739.jpg",
            imageAlt: "Partnership discovery on a desktop",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/strategy-analysis-planning-vision-business-success-concept_53876-121236.jpg",
            imageAlt: "Market trend analysis on a desktop",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-holding-tablet_23-2149105728.jpg?_wi=2",
          imageAlt: "company search app ui",
        },
      ]}
      showStepNumbers={false}
      title="Unlock Powerful Insights & Connections"
      description="Crunchbase equips you with essential tools to stay ahead, whether you're seeking deals, scouting competitors, or planning strategic growth. Our platform is designed for precision and impact."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "companies",
          value: "70M+",
          title: "Companies",
          items: [
            "Venture-backed",
            "Private & Public",
            "Global Coverage",
          ],
        },
        {
          id: "funding",
          value: "$750B+",
          title: "Total Funding",
          items: [
            "Seed to Exit",
            "Equity & Debt",
            "Historical Data",
          ],
        },
        {
          id: "investors",
          value: "1.5M+",
          title: "Investors",
          items: [
            "Angel to Institutional",
            "Active Profiles",
            "Deal History",
          ],
        },
      ]}
      title="Crunchbase by the Numbers"
      description="Our platform's reach and depth empower professionals worldwide with unmatched data accuracy and comprehensive coverage."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Google",
        "Microsoft",
        "Salesforce",
        "Sequoia Capital",
        "Andreessen Horowitz",
        "SoftBank",
        "Deloitte",
      ]}
      title="Trusted by Industry Leaders"
      description="Join the thousands of venture capitalists, entrepreneurs, and corporate strategists who rely on Crunchbase daily."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          role: "Partner",
          company: "Catalyst Ventures",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-successful-entrepreneur_1098-3855.jpg",
          imageAlt: "Sarah Johnson, Partner at Catalyst Ventures",
        },
        {
          id: "2",
          name: "Michael Chen",
          role: "Founder & CEO",
          company: "InnovateFlow",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-businessman-standing-front-business-center_1150-3039.jpg",
          imageAlt: "Michael Chen, Founder & CEO of InnovateFlow",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          role: "VP, Corporate Dev.",
          company: "Global Tech Corp",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/waist-up-confident-businessman-office_329181-19349.jpg",
          imageAlt: "Emily Rodriguez, VP, Corporate Development at Global Tech Corp",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Angel Investor",
          company: "Independent",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-happy-modern-man_23-2148514869.jpg",
          imageAlt: "David Kim, Angel Investor",
        },
        {
          id: "5",
          name: "Jessica Lee",
          role: "Marketing Director",
          company: "GrowthSpark",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-man-black-suit-glasses-looking-front-clenching-fists-happy-excited-standing-pink-wall_141793-50799.jpg",
          imageAlt: "Jessica Lee, Marketing Director at GrowthSpark",
        },
      ]}
      kpiItems={[
        {
          value: "9/10",
          label: "Users recommend Crunchbase",
        },
        {
          value: "40% faster",
          label: "Deal sourcing efficiency",
        },
        {
          value: "5M+",
          label: "Connections made annually",
        },
      ]}
      title="What Our Users Are Saying"
      description="Hear directly from the professionals who leverage Crunchbase to drive their success and gain a competitive edge in their respective fields."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What kind of data does Crunchbase provide?",
          content: "Crunchbase provides comprehensive data on private and public companies, funding rounds, investors, acquisitions, and industry trends, sourced from a variety of public and private channels and verified by our data team.",
        },
        {
          id: "q2",
          title: "Who is Crunchbase for?",
          content: "Crunchbase serves a diverse audience including venture capitalists, angel investors, entrepreneurs, startup founders, corporate development professionals, and business development teams looking for insights and connections.",
        },
        {
          id: "q3",
          title: "How often is the data updated?",
          content: "Our data is continuously updated by our global community, data partners, and in-house research team, ensuring you have access to the most current information available.",
        },
        {
          id: "q4",
          title: "Can I integrate Crunchbase data with my existing tools?",
          content: "Yes, Crunchbase offers various API solutions and integrations to seamlessly blend our data with your existing CRM, analytics, or business intelligence platforms, streamlining your workflow.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to the most common questions about Crunchbase, our data, and how our platform can benefit you."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Latest Insights & Market Trends"
      description="Stay informed with our expert analysis, industry reports, and thought leadership on the evolving landscape of startups, technology, and investment."
      blogs={[
        {
          id: "blog1",
          category: "Market Analysis",
          title: "Decoding the Q3 2024 Global Funding Report",
          excerpt: "A deep dive into the latest trends shaping venture capital, M&A activities, and emerging sectors worldwide.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hand-holding-magnifying-glass_23-2148950414.jpg",
          imageAlt: "Global funding report analysis",
          authorName: "Alex Rivera",
          authorAvatar: "http://img.b2bpic.net/free-photo/authentic-small-youthful-marketing-agency_23-2150167349.jpg",
          date: "October 26, 2024",
        },
        {
          id: "blog2",
          category: "Startup Growth",
          title: "The Rise of AI in Biotech: Investment Opportunities",
          excerpt: "Exploring how artificial intelligence is transforming biotechnology and where smart money is flowing in this innovative sector.",
          imageSrc: "http://img.b2bpic.net/free-vector/people-growing-money-tree-flat-vector-illustration_778687-2734.jpg",
          imageAlt: "AI in biotech investment opportunities",
          authorName: "Dr. Ben Carter",
          authorAvatar: "http://img.b2bpic.net/free-photo/businessman-working-cafe_1157-20926.jpg",
          date: "October 18, 2024",
        },
        {
          id: "blog3",
          category: "Competitive Edge",
          title: "Strategies for Effective Competitor Intelligence",
          excerpt: "Learn how to leverage Crunchbase data to monitor your competition, identify their next moves, and maintain your market advantage.",
          imageSrc: "http://img.b2bpic.net/free-photo/transparent-chess-pieces-board_23-2148198784.jpg",
          imageAlt: "Competitive intelligence strategies",
          authorName: "Chloe Zhang",
          authorAvatar: "http://img.b2bpic.net/free-photo/smile-woman-talking-phone-looking-camera_23-2148317284.jpg",
          date: "October 10, 2024",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Connect with Our Team"
      description="Have questions or need assistance? Reach out to us, and a Crunchbase expert will be in touch to help you navigate our platform and services."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "company",
          type: "text",
          placeholder: "Your Company (Optional)",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-female-ceo-reviewing-graphs-performance-reports-laptop-working-analysis_482257-136383.jpg"
      imageAlt="Global communication network"
      mediaAnimation="slide-up"
      mediaPosition="right"
      buttonText="Send Message"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/3d-data-technology-background-with-flowing-particles_1048-18065.jpg"
      imageAlt="Abstract digital landscape"
      logoText="Crunchbase"
      columns={[
        {
          title: "Platform",
          items: [
            {
              label: "Why Crunchbase",
              href: "#about",
            },
            {
              label: "Products",
              href: "#features",
            },
            {
              label: "Data",
              href: "#metrics",
            },
            {
              label: "Pricing",
              href: "#",
            },
          ],
        },
        {
          title: "Solutions",
          items: [
            {
              label: "For Investors",
              href: "#",
            },
            {
              label: "For Entrepreneurs",
              href: "#",
            },
            {
              label: "For Corp Dev",
              href: "#",
            },
            {
              label: "For Sales",
              href: "#",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "Blog",
              href: "#blog",
            },
            {
              label: "Help Center",
              href: "#faq",
            },
            {
              label: "Community",
              href: "#",
            },
            {
              label: "API",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Crunchbase. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
