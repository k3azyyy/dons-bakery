"use client";

import { useState } from "react";
import { Menu, X, Phone, MapPin, Clock, Mail, Star, ChevronDown } from "lucide-react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const featuredItems = [
  {
    name: "Sourdough Loaf",
    description: "Slow-fermented, crispy crust with a chewy interior. Our signature bread.",
    price: "$9.00",
    emoji: "🍞",
  },
  {
    name: "Butter Croissant",
    description: "Flaky, golden layers of pure indulgence. Baked fresh every morning.",
    price: "$4.50",
    emoji: "🥐",
  },
  {
    name: "Custom Celebration Cake",
    description: "Made to order with your choice of flavor, filling, and decoration.",
    price: "From $45",
    emoji: "🎂",
  },
];

const menuCategories = [
  {
    name: "Breads",
    items: [
      { name: "Classic Sourdough", price: "$9.00" },
      { name: "Multigrain Loaf", price: "$8.50" },
      { name: "Baguette", price: "$4.00" },
      { name: "Focaccia", price: "$7.00" },
    ],
  },
  {
    name: "Pastries",
    items: [
      { name: "Butter Croissant", price: "$4.50" },
      { name: "Almond Croissant", price: "$5.00" },
      { name: "Pain au Chocolat", price: "$5.00" },
      { name: "Cinnamon Roll", price: "$4.50" },
      { name: "Danish Pastry", price: "$4.50" },
    ],
  },
  {
    name: "Cakes & Sweets",
    items: [
      { name: "Slice of the Day", price: "$6.00" },
      { name: "Chocolate Tart", price: "$5.50" },
      { name: "Lemon Drizzle", price: "$5.50" },
      { name: "Custom Cake (whole)", price: "From $45" },
    ],
  },
  {
    name: "Drinks",
    items: [
      { name: "Espresso", price: "$3.00" },
      { name: "Flat White", price: "$4.50" },
      { name: "Latte", price: "$5.00" },
      { name: "Fresh Orange Juice", price: "$4.00" },
    ],
  },
];

const reviews = [
  {
    name: "Maria T.",
    rating: 5,
    text: "Don's sourdough is the best I've ever had. I drive 30 minutes just to get it every Saturday morning.",
  },
  {
    name: "James K.",
    rating: 5,
    text: "The croissants are absolutely divine — perfectly flaky and buttery. My whole office orders from here.",
  },
  {
    name: "Priya S.",
    rating: 5,
    text: "Don made a custom birthday cake for my daughter and it was stunning. Everyone kept asking where we got it.",
  },
  {
    name: "Carlos M.",
    rating: 5,
    text: "Such a warm, welcoming place. The staff is amazing and the pastries are always fresh. My go-to bakery.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* ── Navbar ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-primary text-primary-foreground shadow-md">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <a href="#" className="text-2xl font-bold tracking-tight">
            Don's <span style={{ color: "hsl(var(--gold))" }}>Bakery</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium opacity-80 hover:opacity-100 transition-opacity"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-sm px-5 py-2 text-sm font-semibold bg-primary-foreground text-primary hover:bg-opacity-90 transition-colors"
            >
              Order Now
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-primary border-t border-primary-foreground/20 px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium opacity-80 hover:opacity-100"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ── Hero ── */}
      <section
        className="relative flex flex-col items-center justify-center text-center px-6 pt-32 pb-24 min-h-screen"
        style={{ background: "hsl(var(--primary))" }}
      >
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
          backgroundImage: "repeating-linear-gradient(45deg, hsl(var(--gold)) 0, hsl(var(--gold)) 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }} />
        <span
          className="mb-4 inline-block rounded-full px-4 py-1 text-xs font-semibold tracking-widest uppercase"
          style={{ background: "hsl(var(--gold))", color: "#fff" }}
        >
          Est. 2010 · East Bay, CA
        </span>
        <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground leading-tight mb-6">
          Baked with <br />
          <em className="not-italic" style={{ color: "hsl(var(--gold))" }}>heart & soul.</em>
        </h1>
        <p className="max-w-lg text-primary-foreground/70 text-lg mb-10 leading-relaxed">
          Handcrafted breads, pastries, and cakes made fresh every day at Don's Bakery — your neighborhood favorite.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#menu"
            className="rounded-sm px-8 py-3 font-semibold text-primary"
            style={{ background: "hsl(var(--gold))", color: "#fff" }}
          >
            View Our Menu
          </a>
          <a
            href="#contact"
            className="rounded-sm px-8 py-3 font-semibold border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
          >
            Get in Touch
          </a>
        </div>
        <a href="#menu" className="mt-16 flex flex-col items-center gap-2 text-primary-foreground/40 text-xs tracking-widest">
          <span>SCROLL</span>
          <ChevronDown size={16} className="animate-bounce" />
        </a>
      </section>

      {/* ── Featured Items ── */}
      <section className="py-24 px-6" style={{ background: "hsl(var(--cream))" }}>
        <div className="container mx-auto">
          <p className="text-center text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "hsl(var(--gold))" }}>
            Customer Favorites
          </p>
          <h2 className="text-4xl font-bold text-center text-primary mb-14">
            Our Bestsellers
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredItems.map((item) => (
              <div
                key={item.name}
                className="bg-background rounded-lg p-8 border border-border shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="text-5xl mb-5">{item.emoji}</div>
                <h3 className="text-xl font-bold text-primary mb-2">{item.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-5">
                  {item.description}
                </p>
                <span className="font-bold text-lg" style={{ color: "hsl(var(--gold))" }}>
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Full Menu ── */}
      <section id="menu" className="py-24 px-6 bg-background">
        <div className="container mx-auto">
          <p className="text-center text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "hsl(var(--gold))" }}>
            What We Offer
          </p>
          <h2 className="text-4xl font-bold text-center text-primary mb-14">Our Menu</h2>
          <div className="grid md:grid-cols-2 gap-10">
            {menuCategories.map((cat) => (
              <div key={cat.name}>
                <h3
                  className="text-xs font-bold tracking-widest uppercase mb-5 pb-3 border-b border-border"
                  style={{ color: "hsl(var(--gold))" }}
                >
                  {cat.name}
                </h3>
                <ul className="space-y-4">
                  {cat.items.map((item) => (
                    <li key={item.name} className="flex justify-between items-baseline">
                      <span className="text-foreground font-medium">{item.name}</span>
                      <span className="text-muted-foreground text-sm ml-4 shrink-0">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="py-24 px-6" style={{ background: "hsl(var(--primary))" }}>
        <div className="container mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "hsl(var(--gold))" }}>
            Our Story
          </p>
          <h2 className="text-4xl font-bold text-primary-foreground mb-8">
            Meet Don Polaris
          </h2>
          <div className="text-6xl mb-8">👨‍🍳</div>
          <p className="text-primary-foreground/75 text-lg leading-relaxed mb-6">
            Don Polaris opened Don's Bakery in 2010 with a simple belief: that great bread and pastries could bring a community together. What started as a small passion project has grown into the East Bay's most beloved neighborhood bakery.
          </p>
          <p className="text-primary-foreground/75 text-lg leading-relaxed mb-6">
            Every item on our menu is made by hand, from scratch, using locally sourced ingredients. We start baking before sunrise so that everything you enjoy is as fresh as it gets.
          </p>
          <p className="text-primary-foreground/75 text-lg leading-relaxed">
            Whether you're stopping in for your morning coffee and croissant, or ordering a custom cake for a special occasion — Don and the team are here to make it unforgettable.
          </p>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section id="reviews" className="py-24 px-6" style={{ background: "hsl(var(--cream))" }}>
        <div className="container mx-auto">
          <p className="text-center text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "hsl(var(--gold))" }}>
            What People Say
          </p>
          <h2 className="text-4xl font-bold text-center text-primary mb-14">Customer Reviews</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="bg-background rounded-lg p-7 border border-border shadow-sm"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="hsl(var(--gold))" stroke="none" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed mb-5 italic">"{review.text}"</p>
                <p className="text-sm font-bold text-primary">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact & Form ── */}
      <section id="contact" className="py-24 px-6 bg-background">
        <div className="container mx-auto">
          <p className="text-center text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "hsl(var(--gold))" }}>
            Find Us
          </p>
          <h2 className="text-4xl font-bold text-center text-primary mb-14">Contact & Location</h2>

          <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
            {/* Info */}
            <div className="space-y-8">
              <div className="flex gap-5 items-start">
                <MapPin size={20} className="mt-1 shrink-0" style={{ color: "hsl(var(--gold))" }} />
                <div>
                  <p className="font-bold text-primary mb-1">Address</p>
                  <p className="text-muted-foreground">1234 Baker Street<br />Oakland, CA 94601</p>
                </div>
              </div>
              <div className="flex gap-5 items-start">
                <Phone size={20} className="mt-1 shrink-0" style={{ color: "hsl(var(--gold))" }} />
                <div>
                  <p className="font-bold text-primary mb-1">Phone</p>
                  <a
                    href="tel:+15107982426"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +1 (510) 798-2426
                  </a>
                  <p className="text-xs text-muted-foreground mt-0.5">Don Polaris, Owner</p>
                </div>
              </div>
              <div className="flex gap-5 items-start">
                <Mail size={20} className="mt-1 shrink-0" style={{ color: "hsl(var(--gold))" }} />
                <div>
                  <p className="font-bold text-primary mb-1">Email</p>
                  <a
                    href="mailto:hello@donsbakery.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    hello@donsbakery.com
                  </a>
                </div>
              </div>
              <div className="flex gap-5 items-start">
                <Clock size={20} className="mt-1 shrink-0" style={{ color: "hsl(var(--gold))" }} />
                <div>
                  <p className="font-bold text-primary mb-3">Hours</p>
                  <div className="space-y-1 text-muted-foreground text-sm">
                    <div className="flex justify-between gap-8">
                      <span>Monday – Friday</span>
                      <span className="font-medium">7:00 AM – 6:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-8">
                      <span>Saturday</span>
                      <span className="font-medium">7:00 AM – 5:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-8">
                      <span>Sunday</span>
                      <span className="font-medium">8:00 AM – 3:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h3 className="text-xl font-bold text-primary mb-6">Send Us a Message</h3>
              {submitted ? (
                <div
                  className="rounded-lg p-8 text-center"
                  style={{ background: "hsl(var(--cream))" }}
                >
                  <div className="text-4xl mb-3">🎉</div>
                  <p className="font-bold text-primary text-lg mb-2">Message Sent!</p>
                  <p className="text-muted-foreground text-sm">
                    Thanks for reaching out. Don will get back to you soon.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-5 text-sm underline text-muted-foreground hover:text-primary transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="name">
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-sm border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Jane Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="email">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-sm border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="jane@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="message">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-sm border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="I'd like to order a custom cake for my daughter's birthday..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-sm py-3 font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ background: "hsl(var(--primary))" }}
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background: "hsl(var(--primary))" }} className="py-10 px-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-primary-foreground/60 text-sm">
          <div>
            <p className="text-primary-foreground font-bold text-lg mb-1">
              Don's <span style={{ color: "hsl(var(--gold))" }}>Bakery</span>
            </p>
            <p>Don Polaris · +1 (510) 798-2426</p>
          </div>
          <nav className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-primary-foreground transition-colors">
                {link.label}
              </a>
            ))}
          </nav>
          <p>© {new Date().getFullYear()} Don's Bakery. All rights reserved.</p>
        </div>
      </footer>
      <SpeedInsights />
    </div>
  );
}
