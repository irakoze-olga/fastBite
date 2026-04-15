import React, { useEffect, useRef, useState } from 'react';
import { BarChart3, Check, CheckCircle2, ChevronLeft, ChevronRight, Globe2, Quote, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroImg from '@assets/hero.jpg';
import chef1 from '@assets/chef1.jpg';
import chef2 from '@assets/chef2.jpg';
import chef3 from '@assets/chef3.jpg';
import logo from '@assets/logo.svg';

const heroImage = HeroImg;
const features = [
  {
    icon: Truck,
    title: 'Rapid Delivery',
    text: 'Instantly handling orders with amazing delivery technology and restaurant workflows.',
    color: 'text-red-500',
  },
  {
    icon: Globe2,
    title: 'Global Reach',
    text: 'Expose more restaurants and build visibility in every customer search.',
    color: 'text-blue-600',
  },
  {
    icon: BarChart3,
    title: 'Growth Tools',
    text: 'Deep analytics and marketing tools to optimize your traffic and boost sales.',
    color: 'text-amber-500',
  },
];

const steps = [
  'Login to FastBite',
  'View available restaurants',
  'Visit restaurants , tables and menu',
  'Order whatever you want, enjoy',
];

const tiers = [
  {
    name: 'Basic',
    price: '15%',
    note: 'Perfect for small local restaurants to start delivery.',
    button: 'Start Basic',
    featured: false,
    perks: ['Standard visibility', 'Basic support', 'Core dashboard'],
  },
  {
    name: 'Pro',
    price: '12%',
    note: 'For established restaurants ready to grow.',
    button: 'Start Pro Plan',
    featured: true,
    perks: ['Priority placement', 'Advanced analytics', 'Custom branding'],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    note: 'Tailored solutions for large franchises and food groups.',
    button: 'Contact Sales',
    featured: false,
    perks: ['API integration', 'Account manager', 'Volume discounts'],
  },
];

const testimonials = [
  {
    name: 'Chef Martin D.',
    role: 'Head Chef, Essencia Kivu Hotel',
    image: chef1,
    quote: 'FastBite, I don’t know actually what to say, they are awesome.',
  },
  {
    name: 'Lorien Adkins',
    role: 'Executive Chef, Le Jardin',
    image: chef3,
    quote: 'The platform is elegant, fast, and it helped our restaurant reach more customers quickly.',
  },
  {
    name: 'Chef L. De la Fuente',
    role: 'Kitchen Director, Café Umubano',
    image: chef2,
    quote: 'I was impressed by their fast service and courage, I really appreciate.',
  },
];

const LandingPage: React.FC = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right');
  const slideInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const resumeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goToTestimonial = (index: number) => {
    const nextIndex = (index + testimonials.length) % testimonials.length;
    const isRightDirection =
      nextIndex > activeTestimonial || (activeTestimonial === testimonials.length - 1 && nextIndex === 0);

    setSlideDirection(isRightDirection ? 'right' : 'left');
    setActiveTestimonial(nextIndex);
  };

  const stopAutoPlay = () => {
    if (slideInterval.current) {
      clearInterval(slideInterval.current);
      slideInterval.current = null;
    }
    if (resumeTimeout.current) {
      clearTimeout(resumeTimeout.current);
      resumeTimeout.current = null;
    }
  };

  const startAutoPlay = () => {
    stopAutoPlay();
    setSlideDirection('right');
    slideInterval.current = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  };

  const handleMouseEnter = () => {
    stopAutoPlay();
  };

  const handleMouseLeave = () => {
    resumeTimeout.current = setTimeout(() => {
      startAutoPlay();
    }, 5000);
  };

  useEffect(() => {
    startAutoPlay();
    return () => {
      stopAutoPlay();
    };
  }, []);

  const [navFixed, setNavFixed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setNavFixed(window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#eeeeee] text-[#161616]">
      <div className="w-full bg-white">
        <header className={`transition-all duration-300 ${navFixed ? 'fixed top-0 left-0 right-0 z-50 h-[72px] bg-transparent shadow-none backdrop-blur-md' : 'h-[72px] bg-white border-b border-black/10 shadow-sm'}`}>
          <div className="w-full flex items-center justify-between px-5 sm:px-6 md:px-10 lg:px-12">
            <Link to="/" className="flex items-center gap-3 text-red-600">
              <div className="h-24 w-28 overflow-hidden border-none inline-block">
                <img 
                  src={logo} 
                  alt="FastBite" 
                  className="h-full w-full object-right-top scale-110" 
                />
              </div>

              <span className="text-[22px] font-black tracking-[-0.04em]">FastBite</span>
            </Link>
            <nav className="flex items-center gap-10 text-[15px] font-bold">
              <Link to="/login" className="text-black/85 transition hover:text-red-600">
                Log In
              </Link>
              <Link to="/register" className="rounded-[6px] bg-[#e60000] px-6 py-3 mx-10 text-base text-white transition hover:bg-red-700">
                Join Now
              </Link>
            </nav>
          </div>
        </header>
        <div className={navFixed ? 'h-[64px]' : 'h-0'} />

        <main>
          <section className="relative h-[338px] overflow-hidden bg-black sm:h-[410px] lg:h-[505px]">
            <img
              src={heroImage}
              alt="FastBite burger"
              className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/35" />
            <div className="relative z-10 flex h-full items-center justify-center px-5 sm:px-6 lg:px-10 pb-3 text-center">
              <div className="mt-6 max-w-[620px] text-white drop-shadow-[0_4px_7px_rgba(0,0,0,0.8)]">
                <h1 className="font-cursive text-[36px] font-bold leading-[0.82] sm:text-[54px] lg:text-[68px]">
                  Monitor your restaurant
                  <span className="block">with FastBite</span>
                </h1>
                <p className="mt-7 font-cursive text-[31px] font-bold leading-[0.86] sm:text-[48px] lg:text-[60px]">
                  Discover other restaurants
                  <span className="block">and order from the menu</span>
                </p>
              </div>
            </div>
          </section>

          <section className="grid w-full bg-white py-8 px-5 sm:px-6 md:grid-cols-3 md:px-10">
            {features.map((feature) => (
              <article key={feature.title} className="border-black/10 px-4 py-5 text-center md:border-r md:last:border-r-0">
                <feature.icon className={`mx-auto mb-2.5 ${feature.color}`} size={18} />
                <h2 className="text-[12px] font-extrabold">{feature.title}</h2>
                <p className="mx-auto mt-2 max-w-[190px] text-[8px] leading-[1.55] text-black/45">{feature.text}</p>
              </article>
            ))}
          </section>

          <section className="grid items-center gap-10 bg-[#fff8dc] px-5 py-10 md:grid-cols-[0.95fr_1.05fr] md:px-10 lg:px-16 xl:px-20">
            <div className="space-y-8">
              <div className="max-w-[520px]">
                <h2 className="text-[36px] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#161616]">
                  Your Favorite Restaurants, Delivered Fast
                </h2>
                <p className="mt-4 max-w-[520px] text-[14px] text-black/65">
                  Login to FastBite, explore restaurants and menus, and order your favorite dishes with a smooth, modern experience.
                </p>
              </div>
              <div className="space-y-4">
                {steps.map((step) => (
                  <div key={step} className="flex items-center gap-4 rounded-[26px] border border-black/10 bg-white px-5 py-4 shadow-sm">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white">
                      <CheckCircle2 size={18} />
                    </span>
                    <p className="text-[16px] font-bold text-[#161616]">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[1040px] xl:max-w-[1160px]">
              <div className="absolute right-0 top-10 h-[280px] w-[96%] rounded-[44px] bg-[#fff2bb] shadow-[0_28px_100px_-38px_rgba(239,84,56,0.25)] sm:right-6 md:right-8 lg:right-10" />
              <div className="relative overflow-hidden rounded-[44px] border border-black/10 bg-white shadow-[0_40px_90px_-40px_rgba(0,0,0,0.2)]">
                <div className="p-10 md:p-12 lg:p-14">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-11 w-11 rounded-xl bg-[#fee6dc]" />
                      <span className="text-[14px] font-extrabold uppercase tracking-[0.2em] text-[#b5391c]">FastBite</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="h-2.5 w-20 rounded-full bg-[#f4f1ef]" />
                      <span className="h-10 w-10 rounded-full bg-[#f4f1ef]" />
                    </div>
                  </div>

                  <div className="mt-6 flex justify-center">
                    <img
                      src="/screenshots/hero-replacement.jpg"
                      alt="FastBite screenshot"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = heroImage; }}
                      className="max-w-[92%] lg:max-w-[88%] rounded-[34px] shadow-2xl border border-black/5 slow-tilt"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#fff0ed] px-5 py-10 md:px-10 lg:px-16">
            <div className="mx-auto grid w-full max-w-[1100px] place-items-center gap-6 md:grid-cols-[220px_1fr]">
              <div className="h-[220px] w-[220px] overflow-hidden rounded-[36px] border border-black/10 bg-[#fff] shadow-2xl">
                <div
                  className="relative h-full w-full"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {testimonials.map((testimonial, index) => {
                    const prevIndex = (activeTestimonial - 1 + testimonials.length) % testimonials.length;
                    const nextIndex = (activeTestimonial + 1) % testimonials.length;
                    const isActive = index === activeTestimonial;
                    const isPrev = index === prevIndex;
                    const isNext = index === nextIndex;

                    const baseClasses =
                      'absolute inset-0 transition-all duration-700 ease-out will-change-transform will-change-opacity';
                    const activeClasses = 'translate-x-0 opacity-100 scale-100 z-20';
                    const leftHidden = ' -translate-x-full opacity-0 scale-95 z-10';
                    const rightHidden = ' translate-x-full opacity-0 scale-95 z-10';
                    const hidden = ' translate-x-full opacity-0 scale-95 z-0';

                    let positionClasses = hidden;
                    if (isActive) {
                      positionClasses = activeClasses;
                    } else if (slideDirection === 'right' && isPrev) {
                      positionClasses = leftHidden;
                    } else if (slideDirection === 'left' && isNext) {
                      positionClasses = rightHidden;
                    }

                    return (
                      <img
                        key={testimonial.name}
                        src={testimonial.image}
                        alt={testimonial.name}
                        className={`${baseClasses} ${positionClasses} h-full w-full object-cover`}
                      />
                    );
                  })}
                </div>
              </div>
              <div className="max-w-[520px]">
                <p className="text-[13px] font-extrabold text-[#e60000]">{testimonials[activeTestimonial].name}</p>
                <p className="mt-2 text-[10px] text-black/45">{testimonials[activeTestimonial].role}</p>
                <div className="mt-2 flex text-[15px] text-amber-400">
                  {'★★★★★'.split('').map((star, index) => (
                    <span key={index}>{star}</span>
                  ))}
                </div>
                <div className="mt-7 flex items-start gap-5">
                  <Quote className="mt-1 shrink-0 text-black" size={40} fill="currentColor" />
                  <p className="max-w-[385px] text-[24px] font-extrabold leading-[1.05] tracking-[-0.02em] transition-all duration-700 ease-out">
                    {testimonials[activeTestimonial].quote}
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => goToTestimonial(activeTestimonial - 1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border-[4px] border-black transition hover:border-red-600 hover:text-red-600"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={26} />
              </button>
              <div className="flex items-center gap-4">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => goToTestimonial(index)}
                    className={`h-2 rounded-full transition-all ${index === activeTestimonial ? 'w-8 bg-black' : 'w-2 bg-black/20'}`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => goToTestimonial(activeTestimonial + 1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border-[4px] border-black transition hover:border-red-600 hover:text-red-600"
                aria-label="Next testimonial"
              >
                <ChevronRight size={26} />
              </button>
            </div>
          </section>

          <section className="bg-white px-5 py-10 md:px-10 lg:px-16">
            <div className="text-center">
              <h2 className="text-[13px] font-extrabold">Choose Your Partnership Tier</h2>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {tiers.map((tier) => (
                <article
                  key={tier.name}
                  className={`relative min-h-[270px] rounded-[10px] border px-7 py-6 text-center ${
                    tier.featured
                      ? 'border-[#e60000] bg-[#101928] text-white shadow-xl'
                      : 'border-black/10 bg-white text-[#161616]'
                  }`}
                >
                  {tier.featured && (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-[#e60000] px-4 py-1 text-[7px] font-extrabold uppercase text-white">
                      Recommended
                    </span>
                  )}
                  <p className="text-[12px] font-bold">{tier.name}</p>
                  <h3 className={`mt-2 text-[30px] font-extrabold leading-none ${tier.featured ? 'text-amber-400' : 'text-black'}`}>
                    {tier.price}
                  </h3>
                  <p className={`mx-auto mt-2 max-w-[155px] text-[8px] leading-[1.6] ${tier.featured ? 'text-white/65' : 'text-black/50'}`}>
                    {tier.note}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-left text-[9px]">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex items-center gap-2">
                        <Check size={12} className="text-green-500" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/register"
                    className={`mt-7 inline-flex w-full items-center justify-center rounded-[5px] px-4 py-2.5 text-[9px] font-extrabold ${
                      tier.featured ? 'bg-[#e60000] text-white hover:bg-red-700' : 'border border-black/10 bg-white text-black hover:bg-black/5'
                    }`}
                  >
                    {tier.button}
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <section className="bg-[#ce0000] px-6 py-9 text-center text-white">
            <h2 className="text-[24px] font-extrabold">Ready to grow?</h2>
            <p className="mx-auto mt-2 max-w-[470px] text-[9px] leading-4 text-white/85">
              Join 5,000+ restaurants already scaling with FastBite. Start your 30-day free trial today.
            </p>
            <Link to="/register" className="mt-6 inline-flex rounded-[5px] bg-yellow-400 px-6 py-2.5 text-[10px] font-extrabold text-black hover:bg-yellow-300">
              Sign Up Now
            </Link>
          </section>
        </main>

        <footer className="flex flex-col items-center justify-between gap-3 bg-slate-50 px-5 py-6 text-[10px] font-medium text-black/80 sm:flex-row md:px-10 lg:px-16 border-t border-black/10">
          <Link to="/" className="text-[14px] font-extrabold text-red-600">
            FastBite
          </Link>
          <p className="text-[11px] text-black/70">© 2026 FastBite Technology Inc. All rights reserved.</p>
          <div className="flex gap-5 text-[11px] text-black/70">
            <a href="#" className="transition hover:text-red-600">Privacy</a>
            <a href="#" className="transition hover:text-red-600">Terms</a>
            <a href="#" className="transition hover:text-red-600">Cookie Policy</a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
