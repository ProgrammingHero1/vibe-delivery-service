import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// slides now include image and alt
const slides = [
  {
    title: 'Fast Local Deliveries',
    subtitle: 'Same-day delivery with smart routing.',
    accent: 'On-demand drivers near you',
    image: 'https://images.unsplash.com/photo-1601597112568-6a5a6b2d9b1e?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=0d8b6d8f2a3b9f7a8f3a6d5c1e2f4a6b',
    alt: 'Courier handing a package'
  },
  {
    title: 'Real-time Tracking',
    subtitle: 'Live updates for customers and dispatchers.',
    accent: 'Push notifications and ETA',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=7d3c7c9b2f9d8a1e6b4c2f3d5a8e9c0d',
    alt: 'Map with live tracking'
  },
  {
    title: 'Seamless Integration',
    subtitle: 'APIs for merchants and logistics partners.',
    accent: 'Webhook-ready',
    image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=3c2b1a4f6d7e8c9b0a1b2c3d4e5f6789',
    alt: 'Developer integrating APIs'
  }
];

const testimonials = [
  {
    name: 'Alex R.',
    company: 'QuickKart',
    role: 'Operations Lead',
    avatar: 'https://i.pravatar.cc/120?img=12',
    quote: 'Vibe cut our delivery times in half — amazing UX and reliable drivers.'
  },
  {
    name: 'Maya S.',
    company: 'Bloom & Co.',
    role: 'Founder',
    avatar: 'https://i.pravatar.cc/120?img=47',
    quote: 'Easy integration and fantastic tracking for my shop.'
  },
  {
    name: 'Omar L.',
    company: 'UrbanGrocer',
    role: 'Logistics Manager',
    avatar: 'https://i.pravatar.cc/120?img=32',
    quote: "Customer support is great — deliveries always arrive on time."
  }
];

function IconCheck() {
  return (
    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function Home() {
  const [index, setIndex] = useState(0);
  const [ping, setPing] = useState(null);
  const timer = useRef(null);

  // testimonial carousel state (unchanged)
  const [tIdx, setTIdx] = useState(0);
  const tTimer = useRef(null);

  useEffect(() => {
    timer.current = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4500);
    return () => clearInterval(timer.current);
  }, []);

  useEffect(() => {
    tTimer.current = setInterval(() => setTIdx((i) => (i + 1) % testimonials.length), 5500);
    return () => clearInterval(tTimer.current);
  }, []);

  useEffect(() => {
    let mounted = true;
    fetch('/api/ping')
      .then((r) => r.json())
      .then((d) => { if (mounted) setPing(d?.msg ?? 'no response'); })
      .catch(() => { if (mounted) setPing('backend unreachable'); });
    return () => { mounted = false; };
  }, []);

  // testimonial controls (unchanged)
  function prevTestimonial() { setTIdx((i) => (i - 1 + testimonials.length) % testimonials.length); resetTTimer(); }
  function nextTestimonial() { setTIdx((i) => (i + 1) % testimonials.length); resetTTimer(); }
  function resetTTimer() {
    clearInterval(tTimer.current);
    tTimer.current = setInterval(() => setTIdx((i) => (i + 1) % testimonials.length), 5500);
  }

  return (
    <div className="space-y-12 max-w-6xl mx-auto px-4">
      {/* Top hero + image carousel */}
      <header className="pt-6">
        <div className="rounded-lg overflow-hidden bg-base-100 shadow-lg">
          <div className="relative w-full h-[420px] md:h-[520px]">
            {/* image area */}
            <AnimatePresence initial={false} mode="wait">
              <motion.img
                key={slides[index].image}
                src={slides[index].image}
                alt={slides[index].alt}
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.8 }}
                draggable={false}
              />
            </AnimatePresence>

            {/* dark overlay for contrast */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/40" />

            {/* caption panel */}
            <div className="absolute inset-0 flex items-center">
              <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div className="text-white max-w-xl">
                    <motion.h1
                      key={slides[index].title}
                      initial={{ y: 8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6 }}
                      className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight drop-shadow"
                    >
                      {slides[index].title}
                    </motion.h1>
                    <motion.p
                      key={slides[index].subtitle}
                      initial={{ y: 8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.7 }}
                      className="mt-4 text-lg text-white/90"
                    >
                      {slides[index].subtitle}
                    </motion.p>
                    <div className="mt-6 flex gap-3">
                      <a href="#how" className="btn btn-primary btn-lg">Get Started</a>
                      <a href="#features" className="btn btn-ghost btn-lg text-white/95">Learn More</a>
                    </div>
                    <div className="mt-4 text-sm text-white/80">Backend: {ping ?? 'checking...'}</div>
                  </div>

                  <div className="hidden lg:flex justify-end">
                    <motion.div
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.6 }}
                      className="w-[360px] bg-white/5 p-4 rounded-xl backdrop-blur"
                    >
                      <div className="text-white">
                        <h4 className="font-semibold text-lg">{slides[index].accent}</h4>
                        <p className="text-sm text-white/80 mt-2">{slides[index].subtitle}</p>
                        <div className="mt-4 flex gap-2">
                          {slides.map((_, i) => (
                            <button
                              key={i}
                              onClick={() => setIndex(i)}
                              className={`w-3 h-3 rounded-full ${i === index ? 'bg-primary' : 'bg-white/30'}`}
                              aria-label={`Select slide ${i + 1}`}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>

            {/* subtle controls on bottom-left for mobile */}
            <div className="absolute left-4 bottom-4 flex gap-2 lg:hidden">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-3 h-3 rounded-full ${i === index ? 'bg-primary' : 'bg-white/30'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Key highlights (unchanged) */}
      <section id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div whileHover={{ y: -6 }} className="card bg-base-100 shadow-lg">
          <div className="card-body">
            <div className="flex items-start gap-3">
              <div className="p-3 bg-primary/10 rounded-md">
                <IconCheck />
              </div>
              <div>
                <h4 className="font-semibold">Fast Dispatch</h4>
                <p className="text-sm text-muted">Driver matching and instant pickups in your area.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -6 }} className="card bg-base-100 shadow-lg">
          <div className="card-body">
            <div className="flex items-start gap-3">
              <div className="p-3 bg-secondary/10 rounded-md">
                <svg className="w-6 h-6 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h18M3 17h18" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold">Clear Pricing</h4>
                <p className="text-sm text-muted">Transparent rates and volume discounts.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -6 }} className="card bg-base-100 shadow-lg">
          <div className="card-body">
            <div className="flex items-start gap-3">
              <div className="p-3 bg-accent/10 rounded-md">
                <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold">Developer Friendly</h4>
                <p className="text-sm text-muted">APIs and webhooks for easy integration.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Compare and Testimonials (unchanged logic) */}
      <section id="compare" className="bg-base-100 rounded-lg p-6 shadow-lg">
        <h3 className="text-2xl font-semibold mb-4">Why Vibe vs Competitor</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="col-span-2 overflow-auto">
            <table className="table w-full">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Vibe</th>
                  <th>Competitor</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Average Delivery Time</td>
                  <td><span className="text-success font-medium">~30 min</span></td>
                  <td><span className="text-muted">~60+ min</span></td>
                </tr>
                <tr>
                  <td>Real-time Tracking</td>
                  <td><span className="text-success">Yes</span></td>
                  <td><span className="text-error">Limited</span></td>
                </tr>
                <tr>
                  <td>Transparent Pricing</td>
                  <td><span className="text-success">Yes</span></td>
                  <td><span className="text-muted">Hidden fees</span></td>
                </tr>
                <tr>
                  <td>API & Webhooks</td>
                  <td><span className="text-success">Full</span></td>
                  <td><span className="text-muted">Partial</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="p-4 flex flex-col gap-4 items-center justify-center">
            <div className="text-center">
              <div className="text-4xl font-bold">Switch & Save</div>
              <div className="text-sm text-muted">Migration assistance and onboarding included</div>
            </div>
            <a href="#contact" className="btn btn-primary">Talk to Sales</a>
          </div>
        </div>
      </section>

      <section id="testimonials" className="space-y-6">
        <h3 className="text-2xl font-semibold">What customers say</h3>

        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-muted">Trusted by merchants and operators</div>
            <div className="flex gap-2">
              <button onClick={prevTestimonial} aria-label="Previous" className="btn btn-ghost btn-sm">‹</button>
              <button onClick={nextTestimonial} aria-label="Next" className="btn btn-ghost btn-sm">›</button>
            </div>
          </div>

          <div className="overflow-hidden">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={tIdx}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.6 }}
                className="mx-auto max-w-2xl"
              >
                <div className="card bg-base-100 shadow-lg p-6">
                  <div className="flex gap-4 items-start">
                    <motion.img
                      src={testimonials[tIdx].avatar}
                      alt={testimonials[tIdx].name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div>
                      <p className="italic text-lg">“{testimonials[tIdx].quote}”</p>
                      <div className="mt-4 flex items-center gap-3">
                        <div className="font-medium">{testimonials[tIdx].name}</div>
                        <div className="text-sm text-muted">— {testimonials[tIdx].role}, {testimonials[tIdx].company}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* dots */}
                <div className="mt-4 flex justify-center gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { setTIdx(i); resetTTimer(); }}
                      className={`w-3 h-3 rounded-full ${i === tIdx ? 'bg-primary' : 'bg-base-300'}`}
                      aria-label={`Select testimonial ${i + 1}`}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Professional footer */}
      <footer className="bg-base-200 border-t border-base-300 py-10">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-lg font-bold">Vibe Delivery</div>
            <div className="mt-2 text-sm text-muted">
              Fast, reliable parcel delivery for modern merchants. Contact us for pricing and integrations.
            </div>
            <div className="mt-4 text-sm">
              <div>hello@vibe.delivery</div>
              <div className="text-muted">+1 (555) 123-4567</div>
            </div>
          </div>

          <div className="flex gap-8">
            <div>
              <h5 className="font-medium mb-2">Product</h5>
              <ul className="space-y-2 text-sm text-muted">
                <li><a className="link link-hover">Features</a></li>
                <li><a className="link link-hover">Pricing</a></li>
                <li><a className="link link-hover">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium mb-2">Company</h5>
              <ul className="space-y-2 text-sm text-muted">
                <li><a className="link link-hover">About</a></li>
                <li><a className="link link-hover">Careers</a></li>
                <li><a className="link link-hover">Blog</a></li>
              </ul>
            </div>
          </div>

          <div>
            <h5 className="font-medium mb-2">Stay updated</h5>
            <p className="text-sm text-muted mb-3">Get product updates and new features.</p>
            <form className="flex gap-2">
              <input type="email" placeholder="Email address" className="input input-bordered w-full" />
              <button className="btn btn-primary">Subscribe</button>
            </form>
            <div className="mt-6 flex gap-3 text-muted text-sm">
              <a className="link">Privacy</a>
              <a className="link">Terms</a>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-muted">
          © {new Date().getFullYear()} Vibe Delivery — All rights reserved.
        </div>
      </footer>
    </div>
  );
}
