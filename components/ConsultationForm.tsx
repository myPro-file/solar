"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  consultationSchema,
  type ConsultationFormData,
} from "@/lib/validation";

const billOptions = [
  { value: "", label: "Select range (optional)" },
  { value: "Under ₹2,000", label: "Under ₹2,000" },
  { value: "₹2,000 – ₹5,000", label: "₹2,000 – ₹5,000" },
  { value: "₹5,000 – ₹10,000", label: "₹5,000 – ₹10,000" },
  { value: "Over ₹10,000", label: "Over ₹10,000" },
];

const timeOptions = ["Morning", "Afternoon", "Evening"] as const;

function getMinDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

export default function ConsultationForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ConsultationFormData>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      preferredDate: "",
      preferredTime: undefined,
      monthlyBill: "",
      message: "",
      website: "",
    },
  });

  async function onSubmit(data: ConsultationFormData) {
    if (data.website) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  const inputClass =
    "w-full rounded-lg border border-solar-green/20 bg-white px-4 py-3 text-solar-green placeholder:text-solar-green/40 focus:border-solar-amber focus:outline-none focus:ring-2 focus:ring-solar-amber/30";
  const labelClass = "mb-1.5 block text-sm font-medium text-solar-green";
  const errorClass = "mt-1 text-xs text-red-600";

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
        <span className="text-5xl" role="img" aria-label="Success">
          ✅
        </span>
        <h3 className="mt-4 text-2xl font-bold text-solar-green">
          Consultation booked!
        </h3>
        <p className="mt-3 text-solar-green/70">
          Thank you for your interest. We&apos;ll contact you within 24 hours to
          confirm your appointment.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full bg-solar-green px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-solar-green/90"
        >
          Book another consultation
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <input
        type="text"
        {...register("website")}
        className="absolute -left-[9999px] opacity-0"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            {...register("fullName")}
            className={inputClass}
            placeholder="John Doe"
          />
          {errors.fullName && (
            <p className={errorClass}>{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email *
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className={inputClass}
            placeholder="john@example.com"
          />
          {errors.email && (
            <p className={errorClass}>{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone *
          </label>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            className={inputClass}
            placeholder="+91 98765 43210"
          />
          {errors.phone && (
            <p className={errorClass}>{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="address" className={labelClass}>
            Address / City *
          </label>
          <input
            id="address"
            type="text"
            {...register("address")}
            className={inputClass}
            placeholder="123 Main St, Mumbai"
          />
          {errors.address && (
            <p className={errorClass}>{errors.address.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="preferredDate" className={labelClass}>
            Preferred Date *
          </label>
          <input
            id="preferredDate"
            type="date"
            min={getMinDate()}
            {...register("preferredDate")}
            className={inputClass}
          />
          {errors.preferredDate && (
            <p className={errorClass}>{errors.preferredDate.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="preferredTime" className={labelClass}>
            Preferred Time *
          </label>
          <select
            id="preferredTime"
            {...register("preferredTime")}
            className={inputClass}
            defaultValue=""
          >
            <option value="" disabled>
              Select a time slot
            </option>
            {timeOptions.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p className={errorClass}>{errors.preferredTime.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="monthlyBill" className={labelClass}>
            Monthly Electricity Bill (approx.)
          </label>
          <select
            id="monthlyBill"
            {...register("monthlyBill")}
            className={inputClass}
          >
            {billOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Additional Message
          </label>
          <textarea
            id="message"
            rows={4}
            {...register("message")}
            className={inputClass}
            placeholder="Tell us about your home, roof type, or any questions..."
          />
          {errors.message && (
            <p className={errorClass}>{errors.message.message}</p>
          )}
        </div>
      </div>

      {status === "error" && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-solar-amber py-4 text-base font-semibold text-solar-green transition-colors hover:bg-solar-amber/90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-12"
      >
        {status === "loading" ? "Submitting..." : "Book Free Consultation"}
      </button>
    </form>
  );
}
