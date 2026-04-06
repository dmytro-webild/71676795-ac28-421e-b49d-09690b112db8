"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import SplitAbout from '@/components/sections/about/SplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="aurora"
        cardStyle="layered-gradient"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Why Us",
          id: "why",
        },
        {
          name: "Process",
          id: "process",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Reza Typing"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Your Trusted Partner for Visa & Document Services"
      description="Fast, professional, and reliable document clearing and typing services across the UAE. We handle every government transaction so you don't have to."
      testimonials={[
        {
          name: "Md Saimon Chy",
          handle: "@client",
          testimonial: "Very fast and efficient service. The staff are helpful and professional. Highly recommend for quick and reliable typing work!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/hiker-looking-compass_23-2148107074.jpg",
        },
        {
          name: "Md Ridoy",
          handle: "@client",
          testimonial: "Good service. Friendly staff and quick turnaround. Will definitely return for my next document needs.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-pensive-beautiful-business-woman_1262-2981.jpg",
        },
        {
          name: "Client A",
          handle: "@user",
          testimonial: "Exceptional service for my visa application. Everything was handled perfectly.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-cheering-expressing-support-like-product_176420-44562.jpg",
        },
        {
          name: "Client B",
          handle: "@user",
          testimonial: "Prompt and clear communication throughout the whole process.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-friendly-corporate-woman-extending-arm-handshake-shaking-hand-greeting-business-partner_1258-127155.jpg",
        },
        {
          name: "Client C",
          handle: "@user",
          testimonial: "Very knowledgeable about UAE regulations. Made everything so simple.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-confident-corporate-woman-professional-entrepreneur-smiling-cross-arms-chest-smil_1258-124564.jpg",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/open-blank-notebook-with-eyeglasses-diary-pencil-earphone-keyboard-white-desk_23-2148061519.jpg?_wi=1"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/hiker-looking-compass_23-2148107074.jpg",
          alt: "Md Saimon Chy",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-pensive-beautiful-business-woman_1262-2981.jpg",
          alt: "Md Ridoy",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-cheering-expressing-support-like-product_176420-44562.jpg",
          alt: "Client A",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-friendly-corporate-woman-extending-arm-handshake-shaking-hand-greeting-business-partner_1258-127155.jpg",
          alt: "Client B",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-confident-corporate-woman-professional-entrepreneur-smiling-cross-arms-chest-smil_1258-124564.jpg",
          alt: "Client C",
        },
      ]}
      avatarText="Trusted by 500+ happy clients"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Visa Processing",
          description: "Residency, employment, and visit visas handled accurately.",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-white-floor-lamp_23-2148238529.jpg?_wi=1",
        },
        {
          title: "Emirates ID Services",
          description: "New applications, renewals, and tracking services.",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-white-floor-lamp_23-2148238529.jpg?_wi=2",
        },
        {
          title: "Document Clearing",
          description: "Professional PRO services for all government transactions.",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-white-floor-lamp_23-2148238529.jpg?_wi=3",
        },
        {
          title: "Typing Services",
          description: "High-accuracy typing for all official forms.",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-white-floor-lamp_23-2148238529.jpg?_wi=4",
        },
        {
          title: "Business Setup",
          description: "License applications and company documentation support.",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-white-floor-lamp_23-2148238529.jpg?_wi=5",
        },
        {
          title: "Insurance & Medical",
          description: "Medical fitness and health insurance documentation.",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-white-floor-lamp_23-2148238529.jpg?_wi=6",
        },
      ]}
      title="Our Professional Services"
      description="Comprehensive document clearing services designed to simplify your life in the UAE."
    />
  </div>

  <div id="process" data-section="process">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "step-1",
          value: "1",
          title: "Consult",
          items: [
            "Define your needs",
            "Expert review",
          ],
        },
        {
          id: "step-2",
          value: "2",
          title: "Submit",
          items: [
            "Gather documents",
            "Easy submission",
          ],
        },
        {
          id: "step-3",
          value: "3",
          title: "Process",
          items: [
            "Govt portals",
            "Fast follow-up",
          ],
        },
        {
          id: "step-4",
          value: "4",
          title: "Deliver",
          items: [
            "Completed forms",
            "Final handover",
          ],
        },
      ]}
      title="How We Work"
      description="Our streamlined process ensures your documents are ready without the stress."
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="Why Choose Reza Typing?"
      description="We take the complexity out of government documentation with personalized attention and local expertise."
      imageSrc="http://img.b2bpic.net/free-photo/minimalist-white-floor-lamp_23-2148238529.jpg?_wi=7"
      mediaAnimation="slide-up"
      bulletPoints={[
        {
          title: "Expert Knowledge",
          description: "Up-to-date with current UAE immigration and labor laws.",
        },
        {
          title: "Time Efficiency",
          description: "We prioritize fast turnaround times for all applications.",
        },
        {
          title: "Reliable Support",
          description: "Dedicated representatives to guide you through every step.",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Send Us an Enquiry"
      description="We're here to assist with any query. Send us your requirements today."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Full Name",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "+971 XXX XXX XXXX",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us how we can help...",
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/open-blank-notebook-with-eyeglasses-diary-pencil-earphone-keyboard-white-desk_23-2148061519.jpg?_wi=2"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Reza Typing"
      copyrightText="© 2025 Reza Typing. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
