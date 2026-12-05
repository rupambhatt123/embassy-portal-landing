"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, CheckCircle2, Clock, Mail, MapPin, Phone, Send, User } from "lucide-react";
import websiteData from "@/data/websiteData.json";
import type { DiplomaticMissionData } from "@/types/website";

export default function AppointmentSection() {
  const typedData = websiteData as DiplomaticMissionData;
  const sections = typedData.categories.DiplomaticMission.sections;
  const appointmentData = sections.Appointment.variants.DiplomaticAppointment1;
  const servicesList = sections.Services.variants.DiplomaticServices1.items;
  const consulatesList = sections.Contact.variants.DiplomaticContact1.consulates;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: servicesList[0]?.title ?? "",
    consulate: consulatesList[0]?.city ?? "",
    preferredDate: "",
    preferredTime: appointmentData.timeSlots[0] ?? "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="appointment"
      className="relative w-full py-10 sm:py-14 bg-gradient-to-b from-[#f0f9ff] via-white to-[#fffaf0] text-slate-900 overflow-hidden"
    >
      <div className="max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4 text-left"
          >
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-sky-800">
              {appointmentData.badge}
            </p>

            <h2 className="font-serif font-bold text-slate-900 tracking-tight leading-[1.2] text-2xl sm:text-3xl lg:text-5xl overflow-visible">
              <span>{appointmentData.headingLine} </span>
              <span className="inline-block pr-2 italic font-medium bg-clip-text text-transparent bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600">
                {appointmentData.headingHighlight}
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {appointmentData.description}
            </p>

            <div className="space-y-3 pt-2">
              {appointmentData.instructions.map((item) => (
                <div
                  key={item.title}
                  className="p-3.5 rounded-2xl bg-white border border-sky-100 shadow-sm"
                >
                  <h3 className="font-serif font-bold text-slate-900 text-sm">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{item.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl sm:rounded-3xl border border-sky-100 bg-white p-5 sm:p-7 shadow-md"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    {appointmentData.fields.fullNameLabel}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-sky-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder={appointmentData.fields.fullNamePlaceholder}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    {appointmentData.fields.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-sky-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={appointmentData.fields.emailPlaceholder}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    {appointmentData.fields.phoneLabel}
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-sky-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={appointmentData.fields.phonePlaceholder}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    {appointmentData.fields.consulateLabel}
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-sky-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      name="consulate"
                      value={formData.consulate}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                    >
                      {consulatesList.map((place) => (
                        <option key={place.id} value={place.city}>
                          {place.city}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  {appointmentData.fields.serviceLabel}
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                >
                  {servicesList.map((srv) => (
                    <option key={srv.slug} value={srv.title}>
                      {srv.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    {appointmentData.fields.dateLabel}
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-sky-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      name="preferredDate"
                      required
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    {appointmentData.fields.timeLabel}
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-sky-700 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                    >
                      {appointmentData.timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  {appointmentData.fields.notesLabel}
                </label>
                <textarea
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder={appointmentData.fields.notesPlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 px-6 py-3 text-xs sm:text-sm font-bold text-slate-950 shadow-md hover:scale-[1.01] transition-transform cursor-pointer"
              >
                <span>{appointmentData.submitText}</span>
                <Send className="w-4 h-4" />
              </button>

              {submitted && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-emerald-900 text-xs sm:text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <p>{appointmentData.successMessage}</p>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}