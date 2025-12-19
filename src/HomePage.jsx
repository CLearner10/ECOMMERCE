import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      
      {/* HEADER */}
      <header className="flex items-center justify-end px-8 py-4 bg-black/70">
        <div className="flex items-center gap-4">
          <Link
            to="/signin"
            className="px-4 py-2 text-white border border-white rounded-xl hover:bg-white hover:text-black transition"
          >
            Sign In
          </Link>

          <Link
            to="/signup"
            className="px-4 py-2 bg-white text-black rounded-xl hover:bg-gray-200 transition"
          >
            Sign Up
          </Link>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col items-center text-center px-6 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          InEra's Ecommerce Platform
        </h1>

        <p className="max-w-3xl text-lg text-gray-600 mb-10">
          Welcome to the official ecommerce platform of InEra Software Private Limited.
          Explore AI-powered digital products, intelligent software solutions,
          and modern business tools built for the future.
        </p>

        {/* COMPANY DETAILS */}
        <div className="max-w-4xl text-left space-y-6 text-gray-700">
          <section>
            <h4 className="text-xl font-semibold mb-2">About InEra Software</h4>
            <p>
              InEra Software Private Limited is an Indian private technology company
              incorporated in 2025, specializing in Agentic Artificial Intelligence
              and intelligent software systems.
            </p>
          </section>

          <section>
            <h4 className="text-xl font-semibold mb-2">Overview</h4>
            <p>
              The company builds autonomous AI agents capable of executing tasks,
              coordinating workflows, and adapting to dynamic environments with
              minimal human intervention.
            </p>
          </section>

          <section>
            <h4 className="text-xl font-semibold mb-2">Business & Technology</h4>
            <ul className="list-disc list-inside space-y-1">
              <li>Software and application development</li>
              <li>Agentic AI–based automation systems</li>
              <li>Intelligent workflow solutions</li>
              <li>Data-driven software platforms</li>
            </ul>
          </section>

          <section>
            <h4 className="text-xl font-semibold mb-2">Management</h4>
            <p>
              Led by Chandhan Bohra, Chief Executive Officer (CEO).
            </p>
          </section>
        </div>

        {/* CTA */}
        <Link
          to="/products"
          className="mt-14 inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold rounded-2xl bg-blue-600 text-white hover:bg-blue-700 transition shadow-lg"
        >
          Explore InEra Products
          <ArrowRight size={22} />
        </Link>
      </main>

      {/* FOOTER */}
      <footer className="text-center py-6 text-sm text-gray-500">
        © {new Date().getFullYear()} InEra Software Private Limited. All rights reserved.
      </footer>
    </div>
  );
}
