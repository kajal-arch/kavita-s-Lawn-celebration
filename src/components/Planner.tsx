import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  Users, 
  Utensils, 
  Sparkles, 
  Calendar, 
  User, 
  Mail, 
  FlameKindling,
  Phone, 
  Check, 
  ClipboardCheck, 
  Gift,
  FileCheck
} from 'lucide-react';
import { 
  BASE_VENUE_RENTAL, 
  CATERING_GOLD_STANDARD, 
  CUSTOM_SERVICES, 
  calculateEventCost 
} from '../data';
import { EventType, CateringTier, CostBreakdown } from '../types';

export default function Planner() {
  const [eventType, setEventType] = useState<EventType>('Wedding Gala');
  const [guestCount, setGuestCount] = useState<number>(350);
  const [cateringTier, setCateringTier] = useState<CateringTier>('Gold');
  const [selectedServices, setSelectedServices] = useState<string[]>(['decor', 'sound']);
  const [breakdown, setBreakdown] = useState<CostBreakdown>({
    venueRental: 0,
    cateringTotal: 0,
    servicesTotal: 0,
    taxAmount: 0,
    grandTotal: 0
  });

  const [bookingStep, setBookingStep] = useState<'plan' | 'register' | 'confirmed'>('plan');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    specialRemarks: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [trackingId, setTrackingId] = useState<string>('');

  useEffect(() => {
    const cost = calculateEventCost({
      eventType,
      guestCount,
      cateringTier,
      selectedServices
    });
    setBreakdown(cost);
  }, [eventType, guestCount, cateringTier, selectedServices]);

  const handleServiceToggle = (id: string) => {
    if (selectedServices.includes(id)) {
      setSelectedServices(selectedServices.filter(s => s !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Please provide your full name.';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.length < 8) {
      errors.phone = 'Please enter a valid contact phone number.';
    }
    if (!formData.eventDate) errors.eventDate = 'Please pick a preferred calendar date.';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleRegistrationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      const randomId = 'KL-' + Math.floor(100000 + Math.random() * 90000);
      setTrackingId(randomId);
      setBookingStep('confirmed');
    }
  };

  const handleResetPlanner = () => {
    setBookingStep('plan');
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventDate: '',
      specialRemarks: ''
    });
    setFormErrors({});
  };

  const eventGuides: Record<EventType, { subtitle: string; limit: string }> = {
    'Wedding Gala': { subtitle: 'Our premier all-day majestic garden lawn set.', limit: 'Capacity: 150 - 1,500' },
    'Grand Reception': { subtitle: 'Elite evening gala setup across lawn and grand hall.', limit: 'Capacity: 150 - 1,200' },
    'Engagement Soiree': { subtitle: 'Sophisticated open-air staging and lounge setup.', limit: 'Capacity: 100 - 600' },
    'Corporate Celebration': { subtitle: 'Pillared indoor stage, dual presentation rigs, awards gala.', limit: 'Capacity: 200 - 1,000' },
    'Birthday Celebration': { subtitle: 'Bespoke milestone birthday lounges, themed stages, and live counters.', limit: 'Capacity: 50 - 500' },
    'Private Premium Party': { subtitle: 'Intimate setting, premium gastronomy mixers, and patios.', limit: 'Capacity: 80 - 400' },
  };

  return (
    <section id="planner" className="py-24 sheen-backdrop relative overflow-hidden border-b border-white/10">
      
      {/* Orange Glass Glows */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-orange-500/[0.08] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-400/[0.07] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title Grid */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-gold-200/80 font-sans text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
            No Hidden Fees · Dynamic Pricing
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white mb-6 [text-wrap:balance]">
            Bespoke Event Planner & Estimator
          </h2>
          <p className="text-stone-300 font-light font-sans text-sm sm:text-base leading-relaxed">
            Take full control of your investment. Seamlessly fine-tune your celebration genre, guest configuration, elite catering tiers, and custom setups to receive an instant, transparent price breakdown.
          </p>
          <div className="w-12 h-[1px] bg-white/25 mx-auto mt-6" />
        </div>

        {/* Outer Black Sheen Glass Panel */}
        <div className="glass-sheen-panel">
          
          <AnimatePresence mode="wait">
            
            {/* STEP 1: Main Event Planning Panel */}
            {bookingStep === 'plan' && (
              <motion.div
                key="step-plan"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                
                {/* Left controls panel - 7 Columns */}
                <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 space-y-8 border-b lg:border-b-0 lg:border-r border-white/10">
                  
                  {/* Category 1: Choose Event Type */}
                  <div className="space-y-4">
                    <label className="flex items-center space-x-2 text-xs uppercase font-sans tracking-[0.15em] font-semibold text-gold-200">
                      <Calculator className="w-3.5 h-3.5 text-gold-200" />
                      <span>1. Select Event Celebration Genre</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {(Object.keys(BASE_VENUE_RENTAL) as EventType[]).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setEventType(type)}
                          className={`p-4 text-left border transition-all cursor-pointer ${
                            eventType === type
                              ? 'border-gold-200 bg-gold-200/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
                              : 'border-white/10 hover:border-white/25 bg-white/[0.025] text-stone-300 hover:text-white'
                          }`}
                        >
                          <span className="font-serif text-sm font-light italic block mb-1">
                            {type}
                          </span>
                          <span className="text-[11px] text-stone-400 font-mono tabular-nums block leading-tight">
                            Base: ₹{BASE_VENUE_RENTAL[type].toLocaleString('en-IN')}
                          </span>
                        </button>
                      ))}
                    </div>
                    <div className="p-3 bg-white/[0.03] border border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-300 font-light font-sans">
                      <span>{eventGuides[eventType].subtitle}</span>
                      <span className="text-gold-200 font-semibold uppercase tabular-nums">{eventGuides[eventType].limit}</span>
                    </div>
                  </div>

                  {/* Category 2: Choose Guest Count */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center space-x-2 text-xs uppercase font-sans tracking-[0.15em] font-semibold text-gold-200">
                        <Users className="w-3.5 h-3.5 text-gold-200" />
                        <span>2. Anticipated Guests Invitation</span>
                      </label>
                      <span className="font-mono text-white font-semibold bg-white/[0.06] px-3 py-1 border border-white/15 text-xs tabular-nums">
                        {guestCount} Guests
                      </span>
                    </div>

                    <div className="pt-2">
                      <input
                        type="range"
                        min="100"
                        max="1500"
                        step="5"
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="w-full h-1.5 bg-white/15 appearance-none cursor-pointer accent-gold-200 transition-all focus:outline-none"
                      />
                      <div className="flex items-center justify-between text-[10px] text-stone-400 font-mono pt-2 tabular-nums">
                        <span>Min (100)</span>
                        <span>Intimate (300)</span>
                        <span>Grand Gala (800)</span>
                        <span>Max (1,500)</span>
                      </div>
                    </div>
                  </div>

                  {/* Category 3: Choose Catering Tier */}
                  <div className="space-y-4">
                    <label className="flex items-center space-x-2 text-xs uppercase font-sans tracking-[0.15em] font-semibold text-gold-200">
                      <Utensils className="w-3.5 h-3.5 text-gold-200" />
                      <span>3. Curated Gastronomy Tier</span>
                    </label>

                    <div className="grid grid-cols-3 bg-black/40 p-1.5 border border-white/10">
                      {(Object.keys(CATERING_GOLD_STANDARD) as CateringTier[]).map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setCateringTier(tier)}
                          className={`py-2.5 px-1.5 text-[11px] sm:text-xs font-semibold transition-all cursor-pointer tabular-nums whitespace-nowrap truncate ${
                            cateringTier === tier
                              ? 'bg-gold-300 text-[#050403] shadow-[0_0_18px_rgba(249,115,22,0.35)]'
                              : 'text-stone-400 hover:text-white'
                          }`}
                        >
                          {tier} (₹{CATERING_GOLD_STANDARD[tier].pricePerGuest.toLocaleString('en-IN')}/pl)
                        </button>
                      ))}
                    </div>

                    <motion.div
                      key={cateringTier}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-5 bg-white/[0.03] border border-white/10 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-serif italic text-gold-200">
                          {CATERING_GOLD_STANDARD[cateringTier].description}
                        </span>
                        <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider">
                          Includes Staff & Dining Equipment
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-300 font-sans">
                        {CATERING_GOLD_STANDARD[cateringTier].inclusions.map((item, id) => (
                          <div key={id} className="flex items-center space-x-2 leading-none py-0.5">
                            <Check className="w-3.5 h-3.5 text-gold-200 shrink-0" />
                            <span className="font-light text-stone-200">{item}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Category 4: Add-on Services checkboxes */}
                  <div className="space-y-4">
                    <label className="flex items-center space-x-2 text-xs uppercase font-sans tracking-[0.15em] font-semibold text-gold-200">
                      <Sparkles className="w-3.5 h-3.5 text-gold-200" />
                      <span>4. Optional Premium Layouts & Styling Add-ons</span>
                    </label>

                    <div className="space-y-2.5">
                      {CUSTOM_SERVICES.map((service) => {
                        const isSelected = selectedServices.includes(service.id);
                        return (
                          <div
                            key={service.id}
                            onClick={() => handleServiceToggle(service.id)}
                            className={`p-4 border transition-all cursor-pointer flex items-center justify-between select-none ${
                              isSelected
                                ? 'border-gold-200/70 bg-gold-200/10'
                                : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.05]'
                            }`}
                          >
                            <div className="flex items-start space-x-3.5 max-w-[85%]">
                              <div className={`mt-1 w-4 h-4 border flex items-center justify-center shrink-0 transition-colors ${
                                isSelected ? 'bg-gold-200 border-gold-200 text-[#07080A]' : 'border-white/30'
                              }`}>
                                {isSelected && <Check className="w-3 h-3" />}
                              </div>
                              <div>
                                <h4 className="text-xs sm:text-sm font-semibold text-white">
                                  {service.name}
                                </h4>
                                <p className="text-stone-400 text-[11px] font-light leading-tight mt-1">
                                  {service.description}
                                </p>
                              </div>
                            </div>
                            <span className="text-xs sm:text-sm font-mono font-medium text-gold-200 shrink-0 ml-3 tabular-nums">
                              +₹{service.price.toLocaleString('en-IN')}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* Right Breakdown Panel / Smoked Obsidian Receipt - 5 Columns */}
                <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 bg-black/55 backdrop-blur-2xl text-white flex flex-col justify-between">
                  <div className="space-y-8">
                    
                    <div className="border-b border-white/15 pb-5">
                      <div className="flex items-center space-x-2 text-gold-200 mb-1">
                        <FlameKindling className="w-4 h-4 text-gold-200" />
                        <span className="text-[10px] uppercase tracking-[0.2em] font-mono">
                          Price Estimation Breakdown
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl font-light italic tracking-wide text-white">
                        Kavita's Estimate Card
                      </h3>
                    </div>

                    <div className="space-y-4 text-xs font-sans font-light text-stone-200">
                      
                      <div className="flex justify-between items-center pb-2.5 border-b border-white/10">
                        <span>Venue Rental ({eventType})</span>
                        <span className="font-mono text-white font-medium tabular-nums">₹{breakdown.venueRental.toLocaleString('en-IN')}</span>
                      </div>

                      <div className="flex justify-between items-start pb-2.5 border-b border-white/10">
                        <div className="flex flex-col">
                          <span>Gourmet Catering</span>
                          <span className="text-[10px] text-stone-400 font-mono tabular-nums">
                            {cateringTier} · {guestCount} Plates x ₹{CATERING_GOLD_STANDARD[cateringTier].pricePerGuest.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <span className="font-mono text-white font-medium tabular-nums">₹{breakdown.cateringTotal.toLocaleString('en-IN')}</span>
                      </div>

                      <div className="flex justify-between items-start pb-2.5 border-b border-white/10">
                        <div className="flex flex-col">
                          <span>Special Add-On Services</span>
                          <span className="text-[10px] text-stone-400 font-mono tabular-nums">
                            {selectedServices.length} Selected items
                          </span>
                        </div>
                        <span className="font-mono text-white font-medium tabular-nums">₹{breakdown.servicesTotal.toLocaleString('en-IN')}</span>
                      </div>

                      <div className="flex justify-between items-start pt-2">
                        <div className="flex flex-col">
                          <span>Regulatory Taxes & Fees</span>
                          <span className="text-[10px] text-stone-400 font-mono">
                            12% Regulatory event taxes
                          </span>
                        </div>
                        <span className="font-mono text-white font-medium tabular-nums">₹{breakdown.taxAmount.toLocaleString('en-IN')}</span>
                      </div>

                    </div>

                    <div className="bg-white/[0.04] border border-white/15 p-5 mt-6 flex flex-col justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                      <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-gold-200 mb-1 block">
                        Estimated Final Amount (INR)
                      </span>
                      <div className="flex items-baseline justify-between text-white">
                        <span className="font-serif text-3xl sm:text-4xl font-light italic tracking-tight tabular-nums">
                          ₹{breakdown.grandTotal.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] font-mono text-stone-300 leading-none">
                          All-Inclusive Estimate
                        </span>
                      </div>
                    </div>

                  </div>

                  <div className="mt-10 space-y-4">
                    <button
                      type="button"
                      onClick={() => setBookingStep('register')}
                      className="w-full text-center bg-gold-300 hover:bg-gold-200 text-[#050403] font-sans font-bold py-4 text-xs uppercase tracking-[0.2em] transition-all cursor-pointer hover:-translate-y-0.5 shadow-[0_0_28px_rgba(249,115,22,0.4)] hover:shadow-[0_0_38px_rgba(251,146,60,0.55)]"
                    >
                      <span>Secure Date & Request Consultation</span>
                    </button>
                    <p className="text-[11px] text-center text-stone-400 font-light leading-snug">
                      *Initial digital pricing models are dynamic guides. Actual calendar reserves and event specifications may influence contract quotes.
                    </p>
                  </div>

                </div>

              </motion.div>
            )}

            {/* STEP 2: Lead Inquiry Registration Form */}
            {bookingStep === 'register' && (
              <motion.div
                key="step-register"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="p-6 sm:p-10 lg:p-16 max-w-3xl mx-auto"
              >
                <div className="text-center mb-8 border-b border-white/10 pb-5">
                  <span className="text-gold-200/80 font-sans text-xs uppercase tracking-[0.25em] font-semibold block">
                    Securing Package Parameters
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-light italic text-white mt-1">
                    Complete Your Royal Invitation Inquiry
                  </h3>
                  <p className="text-stone-300 text-xs sm:text-sm font-sans font-light mt-1 max-w-lg mx-auto leading-relaxed">
                    Enter your details below. Our reservation registrar will cross-reference date calendars and send your carbon design copy within 24 hours.
                  </p>
                </div>

                <form onSubmit={handleRegistrationSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gold-200 font-serif italic block">Name of Host / Planning Lead</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          name="name"
                          placeholder="First & Last Name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`w-full pl-11 pr-4 py-3 border bg-white/[0.04] text-white placeholder:text-stone-500 text-xs sm:text-sm focus:border-gold-200 focus:outline-none transition-all ${
                            formErrors.name ? 'border-red-400' : 'border-white/15'
                          }`}
                        />
                      </div>
                      {formErrors.name && <p className="text-red-400 text-[10px] font-mono mt-0.5">{formErrors.name}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gold-200 font-serif italic block">Email Address</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          name="email"
                          placeholder="client@majestic.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full pl-11 pr-4 py-3 border bg-white/[0.04] text-white placeholder:text-stone-500 text-xs sm:text-sm focus:border-gold-200 focus:outline-none transition-all ${
                            formErrors.email ? 'border-red-400' : 'border-white/15'
                          }`}
                        />
                      </div>
                      {formErrors.email && <p className="text-red-400 text-[10px] font-mono mt-0.5">{formErrors.email}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gold-200 font-serif italic block">Mobile Phone Number</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          name="phone"
                          placeholder="+91 755 XXX XXXX"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`w-full pl-11 pr-4 py-3 border bg-white/[0.04] text-white placeholder:text-stone-500 text-xs sm:text-sm focus:border-gold-200 focus:outline-none transition-all ${
                            formErrors.phone ? 'border-red-400' : 'border-white/15'
                          }`}
                        />
                      </div>
                      {formErrors.phone && <p className="text-red-400 text-[10px] font-mono mt-0.5">{formErrors.phone}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gold-200 font-serif italic block">Celebrate Date</label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="date"
                          name="eventDate"
                          value={formData.eventDate}
                          onChange={handleInputChange}
                          className={`w-full pl-11 pr-4 py-3 border bg-white/[0.04] text-white text-xs sm:text-sm focus:border-gold-200 focus:outline-none transition-all ${
                            formErrors.eventDate ? 'border-red-400' : 'border-white/15'
                          }`}
                        />
                      </div>
                      {formErrors.eventDate && <p className="text-red-400 text-[10px] font-mono mt-0.5">{formErrors.eventDate}</p>}
                    </div>

                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gold-200 font-serif italic block">Niche/Special decor ideas or requests (Optional)</label>
                    <textarea
                      name="specialRemarks"
                      rows={3}
                      placeholder="e.g. Seeking pristine white orchid theme setup, specific stage designs, live counters, extra suites..."
                      value={formData.specialRemarks}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-white/15 bg-white/[0.04] text-white placeholder:text-stone-500 text-xs sm:text-sm focus:border-gold-200 focus:outline-none transition-all"
                    />
                  </div>

                  <div className="bg-white/[0.04] p-5 border border-white/10 divide-y divide-white/10 text-xs text-stone-300 font-sans space-y-2.5">
                    <div className="flex justify-between font-semibold text-white">
                      <span>Selected Setup Configuration</span>
                      <span className="text-gold-200 tabular-nums">Total Estimate: ₹{breakdown.grandTotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="pt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-300">
                      <span>{eventType}</span>
                      <span aria-hidden="true" className="text-stone-500">·</span>
                      <span className="tabular-nums">{guestCount} Guests</span>
                      <span aria-hidden="true" className="text-stone-500">·</span>
                      <span>{cateringTier} Buffet</span>
                      {selectedServices.map(sid => (
                        <React.Fragment key={sid}>
                          <span aria-hidden="true" className="text-stone-500">·</span>
                          <span className="capitalize">{sid} Setup</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setBookingStep('plan')}
                      className="px-6 py-3 border border-white/20 hover:bg-white/[0.06] text-stone-200 text-xs uppercase font-bold tracking-[0.15em] transition-colors cursor-pointer"
                    >
                      Back to calculation
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-3.5 bg-gold-300 hover:bg-gold-200 text-[#050403] text-xs uppercase font-bold tracking-[0.15em] transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-[0_0_24px_rgba(249,115,22,0.35)]"
                    >
                      <ClipboardCheck className="w-4 h-4" />
                      <span>Submit Official Inquiry</span>
                    </button>
                  </div>

                </form>
              </motion.div>
            )}

            {/* STEP 3: Confirmation Screen */}
            {bookingStep === 'confirmed' && (
              <motion.div
                key="step-confirmed"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="p-6 sm:p-12 lg:p-16 text-center max-w-2xl mx-auto space-y-8"
              >
                
                <div className="w-16 h-16 bg-gold-200/10 flex items-center justify-center mx-auto border border-gold-200/30">
                  <FileCheck className="w-8 h-8 text-gold-200" />
                </div>

                <div className="space-y-3">
                  <span className="text-gold-200/80 font-sans text-xs uppercase tracking-[0.25em] font-medium block">
                    Inquiry Securely Logged
                  </span>
                  <h3 className="font-serif text-3xl font-light italic text-white">
                    Your Proposal Certificate is Ready!
                  </h3>
                  <p className="text-stone-300 text-xs sm:text-sm font-sans font-light max-w-lg mx-auto leading-relaxed">
                    A carbon proposal has been compiled for your chosen date. Please save your unique confirmation and quote credentials:
                  </p>
                </div>

                {/* Receipt Certificate visual block */}
                <div className="bg-black/45 border border-white/15 p-6 sm:p-8 space-y-6 text-left relative overflow-hidden">
                  
                  <div className="absolute right-4 bottom-4 text-white/[0.03] select-none pointer-events-none transform translate-y-1/2 translate-x-1/4">
                    <Gift className="w-64 h-64" />
                  </div>

                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <span className="font-serif text-lg font-light italic text-white">Kavita's Event Certificate</span>
                      <p className="text-[10px] text-stone-400 uppercase tracking-widest font-mono">Lawn & Hall Reserve Blueprint</p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-gold-200 bg-white/[0.06] px-3 py-1 border border-white/15 tabular-nums">
                      {trackingId}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs font-sans">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stone-400 font-medium block">Lead Planner Name</span>
                      <span className="font-medium text-white mt-1 block font-serif italic">{formData.name}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stone-400 font-medium block">Celebrate Date Selection</span>
                      <span className="font-medium text-white mt-1 flex items-center tabular-nums">
                        <Calendar className="w-3.5 h-3.5 text-gold-200 mr-1.5 shrink-0" />
                        {formData.eventDate}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stone-400 font-medium block">Setup Description</span>
                      <span className="font-medium text-white mt-1 block font-serif italic">{eventType} · {guestCount} Guests</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stone-400 font-medium block">Gourmet Catering Tier</span>
                      <span className="font-medium text-white mt-1 block font-serif italic">{cateringTier} Culinary Feast</span>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex justify-between items-baseline">
                    <span className="text-[10px] uppercase font-mono text-stone-400">Total Estimated Cost Portfolio</span>
                    <span className="font-serif text-2xl sm:text-3xl font-light italic text-gold-200 tabular-nums">
                      ₹{breakdown.grandTotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                </div>

                <div className="space-y-4 pt-4">
                  <div className="text-xs text-stone-300 font-light leading-relaxed max-w-md mx-auto">
                    We have dispatched an automated confirmation email copy to <span className="font-medium text-white">{formData.email}</span>. A senior venue consultant will connect on <span className="font-medium text-gold-200">{formData.phone}</span> to finalize your contract.
                  </div>
                  
                  <div className="flex items-center justify-center space-x-3 pt-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="px-5 py-2.5 border border-white/20 hover:bg-white/[0.06] text-stone-200 text-xs uppercase font-bold tracking-wider transition-colors cursor-pointer"
                    >
                      Print/Download PDF
                    </button>
                    <button
                      type="button"
                      onClick={handleResetPlanner}
                      className="px-5 py-2.5 bg-gold-300 hover:bg-gold-200 text-[#050403] text-xs uppercase font-bold tracking-wider transition-all cursor-pointer shadow-[0_0_20px_rgba(249,115,22,0.3)]"
                    >
                      Rerun Estimator
                    </button>
                  </div>
                </div>

              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
