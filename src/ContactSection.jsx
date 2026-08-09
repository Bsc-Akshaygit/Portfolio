import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
} from "react-feather";
import {
  EMAILJS_CONFIG,
  EMAILJS_ENABLED,
  CONTACT_TO_EMAIL,
} from "./constants/email";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) {
      next.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email";
    }
    if (!form.message.trim()) next.message = "Message is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const sendViaMailtoFallback = () => {
    const subject = encodeURIComponent(
      `New contact from ${form.name} - Portfolio`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    const mailto = `mailto:${CONTACT_TO_EMAIL}?subject=${subject}&body=${body}`;
    window.location.href = mailto;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    setErrorMessage("");

    if (!EMAILJS_ENABLED) {
      sendViaMailtoFallback();
      setTimeout(() => {
        setForm(initialForm);
        setStatus("success");
        setTimeout(() => setStatus("idle"), 4500);
      }, 400);
      return;
    }

    const templateParams = {
      from_name: form.name,
      from_email: form.email,
      phone: form.phone,
      message: form.message,
      to_email: CONTACT_TO_EMAIL,
      subject: `New contact from ${form.name} - Portfolio`,
    };

    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams,
        EMAILJS_CONFIG.PUBLIC_KEY
      );
      setForm(initialForm);
      setStatus("success");
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      console.error("EmailJS send failed:", err);
      const detail =
        err && typeof err === "object" && "text" in err
          ? String(err.text || err.message || "")
          : "";
      setErrorMessage(
        detail
          ? `Couldn't send automatically (${detail}). Opening your email app instead...`
          : "Couldn't send automatically. Opening your email app instead..."
      );
      setStatus("error");
      setTimeout(() => sendViaMailtoFallback(), 800);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#070511] py-16 md:py-24 px-4 sm:px-6 scroll-mt-[4.5rem] sm:scroll-mt-[5rem] md:scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-12 md:mb-20">

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white">
            CONTACT ME
          </h2>

          <div className="w-20 h-1 bg-pink-500 rounded-full mx-auto mt-6" />

        </div>

        {/* Grid */}

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start lg:items-center">

          {/* LEFT */}

          <div className="text-center lg:text-left">

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold leading-tight text-white">
              Let's Build Something
              <br />
              <span className="text-pink-500">
                Incredible Together
              </span>
            </h2>

            <p className="text-gray-400 mt-6 sm:mt-8 text-sm sm:text-base leading-7 sm:leading-8 max-w-lg mx-auto lg:mx-0">
              Have a project in mind or just want to say hi?
              I'm always open to discussing new opportunities
              and innovative ideas.
            </p>

            <div className="space-y-6 sm:space-y-8 mt-10 sm:mt-14">

              <Info
                icon={<Mail size={20} />}
                title="EMAIL"
                value={CONTACT_TO_EMAIL}
                href={`mailto:${CONTACT_TO_EMAIL}`}
              />

              <Info
                icon={<MapPin size={20} />}
                title="LOCATION"
                value="Indapur, Pune, Maharashtra"
              />

              <Info
                icon={<Phone size={20} />}
                title="PHONE"
                value="+91-8446696160"
                href="tel:+918446696160"
              />

            </div>

          </div>

          {/* RIGHT */}

          <form
            onSubmit={handleSubmit}
            className="bg-[#1b1727] rounded-2xl sm:rounded-3xl border border-white/10 p-5 sm:p-8 md:p-10 shadow-2xl w-full"
            noValidate
          >

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">

              <Input
                label="YOUR NAME"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                error={errors.name}
              />

              <Input
                label="MOBILE NO"
                name="phone"
                type="tel"
                placeholder="Enter mobile number"
                value={form.phone}
                onChange={handleChange}
                error={errors.phone}
              />

            </div>

            <div className="mt-6">

              <Input
                label="YOUR EMAIL"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
              />

            </div>

            <div className="mt-6">

              <label className="block text-xs tracking-widest text-gray-400 mb-3">
                YOUR MESSAGE
              </label>

              <textarea
                name="message"
                rows="5"
                placeholder="Drop your message here..."
                value={form.message}
                onChange={handleChange}
                className={`w-full bg-[#2a2638] rounded-2xl border px-5 py-4 text-white outline-none focus:border-pink-500 resize-none min-h-[140px] ${
                  errors.message ? "border-red-500/80" : "border-white/10"
                }`}
              />
              {errors.message && (
                <p className="mt-2 text-xs text-red-400">{errors.message}</p>
              )}

            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              onTouchEnd={(e) => {
                if (status !== "loading") {
                  e.preventDefault();
                  const formEl = e.currentTarget.closest('form');
                  if (formEl) formEl.requestSubmit();
                }
              }}
              className="w-full mt-8 bg-pink-600 hover:bg-pink-500 disabled:bg-pink-600/60 disabled:cursor-not-allowed transition rounded-2xl py-4 text-white font-semibold flex items-center justify-center gap-3 min-h-[52px] touch-manipulation"
            >
              {status === "success" ? (
                <>
                  Message Sent!
                  <Send size={18} />
                </>
              ) : status === "loading" ? (
                <>
                  Sending...
                  <Send size={18} />
                </>
              ) : (
                <>
                  Send Message
                  <Send size={18} />
                </>
              )}
            </button>

            {status === "success" && (
              <p className="mt-4 text-center text-sm text-green-400">
                Thanks! Your message was sent to {CONTACT_TO_EMAIL}. I'll get back to you soon.
              </p>
            )}

            {status === "error" && (
              <p className="mt-4 flex items-start justify-center gap-2 text-center text-sm text-red-400">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{errorMessage || "Something went wrong. Please try again."}</span>
              </p>
            )}

            {!EMAILJS_ENABLED && status === "idle" && (
              <p className="mt-3 text-center text-[11px] text-gray-500">
                EmailJS not configured yet — form will open your email app on submit.
              </p>
            )}

          </form>

        </div>
      </div>
    </section>
  );
}

function Info({ icon, title, value, href }) {
  const content = (
    <div className="flex items-start sm:items-center gap-4 sm:gap-5 text-left min-h-[56px]">

      <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl bg-[#1f1b2d] border border-white/10 flex items-center justify-center text-pink-500 min-w-[48px] min-h-[48px]">
        {icon}
      </div>

      <div className="min-w-0 flex-1">

        <p className="text-xs tracking-widest text-gray-500">
          {title}
        </p>

        <p className="text-white font-medium break-words text-sm sm:text-base">
          {value}
        </p>

      </div>

    </div>
  );

  return href ? (
    <a href={href} className="block hover:opacity-80 transition touch-manipulation">
      {content}
    </a>
  ) : (
    content
  );
}

function Input({ label, name, type = "text", placeholder, value, onChange, error }) {
  return (
    <div>

      <label className="block text-xs tracking-widest text-gray-400 mb-3">
        {label}
      </label>

      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full bg-[#2a2638] rounded-xl border px-5 py-4 text-white outline-none focus:border-pink-500 min-h-[52px] font-base ${
          error ? "border-red-500/80" : "border-white/10"
        }`}
      />
      {error && <p className="mt-2 text-xs text-red-400">{error}</p>}

    </div>
  );
}
