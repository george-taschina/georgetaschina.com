"use client";

import React, { useState, useEffect } from "react";
import BrandCarousel from "@/components/BrandCarousel";
import CompanyTitle from "@/components/CompanyTitle";
import Projects from "../Projects";
import ContactMe from "../ContactMe";
import Footer from "../Footer";

const Home = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    setIsMounted(true);
    setTimeout(() => {
      setOpacity(1);
    }, 100);
  }, []);

  type CarouselItem = {
    src: string;
    alt: string;
  };

  const brands: CarouselItem[] = [
    { src: "/nest.png", alt: "NestJS" },
    { src: "/typescript.png", alt: "TypeScript" },
    { src: "/vue.png", alt: "Nuxt.js" },
  ];

  return (
    <main>
      <CompanyTitle
        title="Senior Software Engineer at Fleequid"
        firstDescription="Architecting Solutions for B2B Commercial Vehicle Marketplace"
        secondDescription="I architect and develop core features for a B2B commercial vehicle marketplace connecting sellers and buyers across multiple regions. Working in a modern monorepo, I deliver full-stack solutions using NestJS for backend microservices, Nuxt.js for frontend apps, and PostgreSQL for data persistence."
      />
      <BrandCarousel items={brands} className={"my-7"} />
      <div className="bg-neutral-900">
        <div className="w-full text-black mt-8 | xl:mt-12">
          <svg
            className="w-full fill-background"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1600 162"
          >
            <path d="M1600 0v113.868c-91.328-1.407-173.577 60.877-297.907 45.57-124.33-15.308-103.654-33.11-207.373-63.606-69.147-20.33-143.387-20.33-222.72 0-56.554 17.89-114.692 23.901-174.415 18.036-89.585-8.798-84.69-15.89-199.92-48.532-89.414-25.328-211.396-25.328-247.427-27.283-68.21-3.7-151.622 9.683-250.238 40.15V0h1600z"></path>
          </svg>
        </div>
        <div className="container mx-auto py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-36 pt-56">
            <div className="order-1 px-2 flex flex-col justify-center items-center text-center text-white font-bold text-3xl">
              Complex Business Logic & Domain-Driven Design
            </div>
            <div className="order-2 px-2 flex flex-col justify-center text-right text-white border-r-4">
              My work includes designing and implementing complex business logic
              for auctions, direct sales, order flows, and payment integrations.
              I lead architectural decisions, apply domain-driven design
              principles, and ensure high code quality through strong test
              coverage. My contributions span:
              <ul
                className="list-disc pl-4 pr-4 mt-4"
                style={{
                  direction: "rtl",
                }}
              >
                <li>Schema design and database architecture</li>
                <li>RESTful API development and microservices</li>
                <li>Frontend implementation with Nuxt.js</li>
                <li>Third-party payment and service integrations</li>
              </ul>
            </div>
            <div className="order-4 md:order-3 px-2 flex flex-col justify-center text-left text-white border-l-4">
              I recently built a powertrain-warranty eligibility engine that
              evaluates vehicles using multi-dimensional criteria.
              <ul className="list-disc pl-4 text-left my-4">
                <li>Vehicle class and category</li>
                <li>Mileage and maintenance history</li>
                <li>Fuel type compatibility</li>
                <li>Age and condition assessment</li>
              </ul>
              The system provides real-time eligibility checks and integrates
              seamlessly with the auction and sales workflows.
            </div>
            <div className="order-3 md:order-4 px-2 flex flex-col justify-center items-center text-center text-white font-bold text-3xl">
              Scalable Value-Added Services
            </div>
            <div className="order-5 px-2 flex flex-col justify-center items-center text-center text-white font-bold text-3xl">
              Market Innovation & Impact
            </div>
            <div className="order-6 px-2 flex flex-col justify-center text-right text-white border-r-4">
              I identified a market gap and proposed an offline sales workflow
              that lets representatives close deals outside the digital
              platform, increasing conversions by 20%. This comprehensive
              solution included:
              <ul
                className="list-disc pl-4 pr-4 mt-4"
                style={{
                  direction: "rtl",
                }}
              >
                <li>Building negotiation flows for field representatives</li>
                <li>Order management system for offline transactions</li>
                <li>CSV reporting and analytics for administrators</li>
                <li>Integration with existing platform workflows</li>
              </ul>
            </div>
          </div>
          <div className="md:h-screen flex justify-center items-center text-center font-bold text-3xl p-8">
            Delivering enterprise-grade solutions in a fast-paced B2B
            marketplace environment.
          </div>
        </div>
      </div>
      <Projects />
      <ContactMe />
      <Footer />
    </main>
  );
};

export default Home;
