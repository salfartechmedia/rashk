
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
//   Instagram,
//   Facebook,
  MessageCircle,
  MapPin,
} from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const recipient = "YOUR_EMAIL_HERE";

    const body = `
Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}
`;

    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  const inputStyle =
    "w-full border-b border-[#292722]/20 bg-transparent py-4 text-sm text-[#292722] outline-none transition-colors placeholder:text-[#968B7B] focus:border-[#292722]";

  return (
    <main className="bg-[#F3EBDD] text-[#292722]">

      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-6 pb-16 pt-16 md:px-12 md:pb-24 md:pt-24">

        <p className="mb-6 text-[10px] tracking-[0.3em] text-[#8B7355]">
          WE'D LOVE TO HEAR FROM YOU
        </p>

        <h1 className="font-serif text-6xl font-normal leading-tight md:text-8xl">
          Let's Talk<span className="italic text-[#8B7355]">.</span>
        </h1>

        <p className="mt-5 max-w-lg text-sm leading-7 text-[#625B50] md:text-base">
          Have a question about your order, products or
          anything else? We're here to help. Reach out
          and let's start a conversation.
        </p>

        {/* Editorial Banner */}
        <div className="relative mt-12 h-[220px] overflow-hidden bg-[#E5DCCB] md:mt-16 md:h-[360px]">
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-serif text-5xl italic text-[#8B7355]/60 md:text-8xl">
              RASHK.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="mx-auto grid max-w-[1440px] gap-16 px-6 pb-24 md:grid-cols-2 md:gap-24 md:px-12">

        {/* Left Information */}
        <div>

          <p className="text-[10px] tracking-[0.25em] text-[#8B7355]">
            GET IN TOUCH
          </p>

          <h2 className="mt-5 font-serif text-4xl md:text-5xl">
            We'd love to
            <br />
            hear from you.
          </h2>

          <p className="mt-6 max-w-sm text-sm leading-7 text-[#625B50]">
            Whether you need help with an order, have a
            product enquiry or simply want to connect,
            our team is ready to assist.
          </p>

          {/* Contact Details */}
          <div className="mt-12 space-y-8">

            <div className="flex gap-4">
              <Mail className="mt-1" size={20} strokeWidth={1.4} />
              <div>
                <h3 className="text-sm font-medium">Email Us</h3>
                <p className="mt-2 text-sm text-[#746B5D]">
                  YOUR_EMAIL_HERE
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <MessageCircle size={20} strokeWidth={1.4} />
              <div>
                <h3 className="text-sm font-medium">Customer Support</h3>
                <p className="mt-2 text-sm text-[#746B5D]">
                  For order and product enquiries.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <MapPin size={20} strokeWidth={1.4} />
              <div>
                <h3 className="text-sm font-medium">Our Location</h3>
                <p className="mt-2 text-sm text-[#746B5D]">
                  India
                </p>
              </div>
            </div>

          </div>

          {/* Social */}
          <div className="mt-14 border-t border-[#292722]/15 pt-7">
            <p className="mb-5 text-[10px] tracking-[0.2em] text-[#8B7355]">
              FOLLOW OUR JOURNEY
            </p>

            {/* <div className="flex gap-5">
              <Link href="https://instagram.com" aria-label="Instagram">
                <Instagram size={21} strokeWidth={1.4} />
              </Link>

              <Link href="https://facebook.com" aria-label="Facebook">
                <Facebook size={21} strokeWidth={1.4} />
              </Link>
            </div> */}
          </div>

        </div>

        {/* Contact Form */}
        <div className="bg-[#EAE1D2] p-6 md:p-10">

          <p className="text-[10px] tracking-[0.25em] text-[#8B7355]">
            CONTACT FORM
          </p>

          <h2 className="mt-4 font-serif text-3xl">
            Send us a message.
          </h2>

          <p className="mt-3 text-sm text-[#746B5D]">
            Fill in the details below and we'll be happy
            to assist you.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            <input
              name="name"
              type="text"
              required
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className={inputStyle}
            />

            <input
              name="email"
              type="email"
              required
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className={inputStyle}
            />

            <select
              name="subject"
              required
              value={form.subject}
              onChange={handleChange}
              className={inputStyle}
            >
              <option value="">Select Subject</option>
              <option value="Order Enquiry">Order Enquiry</option>
              <option value="Product Enquiry">Product Enquiry</option>
              <option value="Shipping & Delivery">Shipping & Delivery</option>
              <option value="Return & Refund">Return & Refund</option>
              <option value="Other">Other</option>
            </select>

            <textarea
              name="message"
              required
              rows={5}
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              className={`${inputStyle} resize-none`}
            />

            <button
              type="submit"
              className="group flex w-full items-center justify-between bg-[#292722] px-7 py-5 text-xs tracking-[0.18em] text-[#F3EBDD] transition-colors hover:bg-[#514A3F]"
            >
              SEND MESSAGE
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>

          </form>
        </div>

      </section>

      {/* Bottom Banner */}
      <section className="border-t border-[#292722]/15 px-6 py-16 text-center md:py-20">
        <p className="text-[10px] tracking-[0.25em] text-[#8B7355]">
          RASHK — CONTEMPORARY MENSWEAR
        </p>

        <h2 className="mt-5 font-serif text-3xl italic md:text-5xl">
          Thank you for being here.
        </h2>
      </section>

    </main>
  );
}
