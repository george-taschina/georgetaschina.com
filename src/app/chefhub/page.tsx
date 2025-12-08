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
    { src: "/gcp.png", alt: "Google Cloud Platform" },
  ];

  return (
    <main>
      <CompanyTitle
        title="ChefHub - Cofounder & Lead Developer"
        firstDescription="Building Italy's Premier Culinary Professional Marketplace"
        secondDescription="I cofounded and entirely developed ChefHub, a platform connecting culinary professionals across Italy. From initial market research to production deployment, I architected and built every component of this full-stack application using NestJS, Nuxt.js, PostgreSQL, and Google Cloud Platform."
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
              Scalable Backend Architecture
            </div>
            <div className="order-2 px-2 flex flex-col justify-center text-right text-white border-r-4">
              I architected a scalable RESTful API using NestJS and TypeScript
              with modular architecture principles. The backend features:
              <ul
                className="list-disc pl-4 pr-4 mt-4"
                style={{
                  direction: "rtl",
                }}
              >
                <li>JWT authentication and role-based access control (RBAC)</li>
                <li>TypeORM integration with PostgreSQL</li>
                <li>Complex database schemas with geospatial queries</li>
                <li>File upload system and email notification service</li>
              </ul>
            </div>
            <div className="order-4 md:order-3 px-2 flex flex-col justify-center text-left text-white border-l-4">
              Developed a server-side rendered application using Nuxt 3 for
              optimal SEO performance. The frontend includes:
              <ul className="list-disc pl-4 text-left mt-4">
                <li>Responsive UI built with Tailwind CSS</li>
                <li>Interactive maps with geolocation features</li>
                <li>Dynamic filtering and advanced search capabilities</li>
                <li>100+ SEO-optimized city landing pages</li>
                <li>Structured data implementation (Schema.org)</li>
                <li>State management with Pinia</li>
              </ul>
            </div>
            <div className="order-3 md:order-4 px-2 flex flex-col justify-center items-center text-center text-white font-bold text-3xl">
              High-Performance Frontend with Nuxt.js
            </div>
            <div className="order-5 px-2 flex flex-col justify-center items-center text-center text-white font-bold text-3xl">
              Cloud Infrastructure & DevOps Excellence
            </div>
            <div className="order-6 px-2 flex flex-col justify-center text-right text-white border-r-4">
              Deployed containerized applications on Google Cloud Run with
              enterprise-grade DevOps practices:
              <ul
                className="list-disc pl-4 pr-4 mt-4"
                style={{
                  direction: "rtl",
                }}
              >
                <li>Auto-scaling infrastructure for optimal resource usage</li>
                <li>CI/CD pipeline via GitHub Actions</li>
                <li>Automated testing and deployment workflows</li>
                <li>Sentry integration for error monitoring and alerting</li>
                <li>Zero-downtime deployments with automated rollbacks</li>
              </ul>
            </div>
            <div className="order-8 md:order-7 px-2 flex flex-col justify-center text-left text-white border-l-4">
              Beyond technical development, I led the business foundation of
              ChefHub:
              <ul className="list-disc pl-4 text-left mt-4">
                <li>Conducted comprehensive market research of Italian culinary industry</li>
                <li>Developed customer acquisition strategies</li>
                <li>Performed stakeholder interviews with chefs and restaurants</li>
                <li>Defined product roadmap based on user needs and market gaps</li>
              </ul>
            </div>
            <div className="order-7 md:order-8 px-2 flex flex-col justify-center items-center text-center text-white font-bold text-3xl">
              Business Leadership & Market Strategy
            </div>
          </div>
          <div className="md:h-screen flex justify-center items-center text-center font-bold text-3xl p-8">
            <div className="flex flex-col gap-6">
              <p>
                Delivered exceptional results: 80%+ Lighthouse scores,
                comprehensive error tracking reducing bug resolution by 60%, and
                scalable architecture supporting continuous growth.
              </p>
              <a
                href="https://chefhub.it/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-special hover:opacity-70 transition-opacity underline"
              >
                Visit ChefHub.it
              </a>
            </div>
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
