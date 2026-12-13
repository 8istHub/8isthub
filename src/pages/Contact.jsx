import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Sparkles } from "lucide-react";
import emailjs from "@emailjs/browser";
import GhostBuddy from "@/components/ui/GhostBuddy";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const serviceOptions = [
  "Celebrity Collaboration",
  "Creative Marketing",
  "Influencer Marketing",
  "Creative Direction",
  "Website Production",
];

const roleOptions = [
  { label: "Creator", desc: "Looking for management, brand deals, or production" },
  { label: "Brand", desc: "Looking for creator campaigns, talent, or creative" },
];

const countryCodes = [
  { code: "+91", label: "IN +91" },
  { code: "+1", label: "US/CA +1" },
  { code: "+44", label: "UK +44" },
  { code: "+971", label: "UAE +971" },
  { code: "+65", label: "SG +65" },
  { code: "+61", label: "AU +61" },
  { code: "+49", label: "DE +49" },
];

const stepClass = "animate-[fadeSlide_0.28s_ease-out] motion-reduce:animate-none";
const labelClass = "block text-xs font-medium uppercase tracking-wider text-neutral-400";
const inputClass =
  "min-h-[54px] w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 text-base text-white placeholder-neutral-600 outline-none transition focus:border-[#E63922] focus:bg-white/[0.05]";

function CursorGlowText({ text }) {
  const setGlow = (element, x, y) => {
    element.style.setProperty("--glow-x", x);
    element.style.setProperty("--glow-y", y);
  };

  return (
    <span
      data-text={text}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setGlow(
          e.currentTarget,
          `${((e.clientX - rect.left) / rect.width) * 100}%`,
          `${((e.clientY - rect.top) / rect.height) * 100}%`
        );
      }}
      onPointerLeave={(e) => setGlow(e.currentTarget, "50%", "50%")}
      className="relative inline-block cursor-default  text-transparent [-webkit-text-stroke:1.2px_rgba(255,255,255,0.65)] after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(ellipse_34%_90%_at_var(--glow-x,50%)_var(--glow-y,50%),#f47a42_0%,#a94326_38%,transparent_100%)] after:bg-clip-text after:text-transparent after:opacity-0 after:transition-opacity after:duration-300 after:content-[attr(data-text)] hover:after:opacity-100 motion-reduce:after:transition-none"
    >
      {text}
    </span>
  );
}

function StepHeading({ title, subtitle }) {
  return (
    <>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      <p className="mt-2 text-sm text-neutral-400">{subtitle}</p>
    </>
  );
}

function ChoiceButton({ label, desc, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-2xl border px-5 text-left transition-all duration-200 motion-reduce:transition-none ${
        desc ? "min-h-[68px] py-4" : "min-h-[54px] py-3.5"
      } ${
        selected
          ? "border-white bg-white text-[#090909] shadow-lg"
          : "border-white/10 bg-white/[0.03] text-[#F5F2ED] hover:border-white/30 hover:bg-white/[0.07]"
      }`}
    >
      <div>
        <span className={`block text-base ${desc ? "font-semibold" : "font-medium"}`}>{label}</span>
        {desc && (
          <p className={`mt-0.5 text-xs ${selected ? "text-neutral-700" : "text-neutral-400"}`}>{desc}</p>
        )}
      </div>
      <ArrowRight size={17} className={`shrink-0 ${selected ? "text-[#090909]" : "text-neutral-500"}`} />
    </button>
  );
}

function ErrorText({ message }) {
  if (!message) return null;
  return (
    <p id="step-error" role="alert" className="mt-2.5 text-xs font-medium text-[#ff6b57]">
      {message}
    </p>
  );
}

function TextField({ id, label, error, ...inputProps }) {
  return (
    <div className="mt-7">
      <label htmlFor={id} className={labelClass}>{label}</label>
      <input
        id={id}
        autoFocus
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "step-error" : undefined}
        className={`mt-2.5 ${inputClass}`}
        {...inputProps}
      />
      <ErrorText message={error} />
    </div>
  );
}

function SubmitButton({ children, disabled }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="mt-7 flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#E63922] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#f04730] disabled:opacity-60"
    >
      {children}
      <ArrowRight size={16} />
    </button>
  );
}

function BackButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-400 transition hover:text-white"
    >
      <ArrowLeft size={14} />
      Back
    </button>
  );
}

const emptyForm = { need: "", name: "", email: "", userType: "", countryCode: "+91", phone: "" };

export default function Contact() {
  // Steps: 1 = Service, 2 = Name, 3 = Email, 4 = Creator/Brand, 5 = WhatsApp, 6 = Done
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const advanceTimerRef = useRef(null);
  const { need, name, email, userType, countryCode, phone } = form;
  const digits = phone.replace(/\D/g, "");

  const setField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  };

  const goTo = (target) => {
    setError("");
    setStep(target);
  };

  const select = (field, value, nextStep) => {
    setField(field, value);
    clearTimeout(advanceTimerRef.current);
    advanceTimerRef.current = setTimeout(() => setStep(nextStep), 240);
  };

  const next = (isValid, message, nextStep) => (e) => {
    e.preventDefault();
    if (isValid) goTo(nextStep);
    else setError(message);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (digits.length < 7 || digits.length > 15) {
      setError("Please enter a valid WhatsApp number (7–15 digits).");
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setError("Email service is not configured. Check your .env variables.");
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          service: need,
          from_name: name.trim(),
          from_email: email.trim(),
          user_type: userType,
          whatsapp: `${countryCode} ${digits}`,
          page_url: window.location.href,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStep(6);
    } catch (err) {
      console.error("EmailJS Error:", err);
      setError(err?.text || err?.message || "Failed to send your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    goTo(1);
  };

  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#090909] px-5 pb-24 pt-28 text-[#F5F2ED] md:px-10 md:pt-36">
      <div className="pointer-events-none absolute -top-40 left-1/4 -z-10 h-[520px] w-[520px] rounded-full bg-[#E63922]/12 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-10 right-10 -z-10 h-[420px] w-[420px] rounded-full bg-[#FF6B00]/10 blur-[140px]" />

      <div className="mx-auto max-w-[1440px]">
        <div className="border-b border-white/10 pb-14 md:pb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#f47a42]">
            <Sparkles size={13} />
            Start a Conversation
          </div>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.03] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            Let's make
            <br />
            <CursorGlowText text="something iconic." />
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-400 md:text-lg">
            Whether you are a brand ready to launch creator-led campaigns or a
            creator looking for full-stack management, tell us what you're
            building and our team will respond within 24 hours.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 overflow-hidden rounded-[28px] border border-white/10 bg-[#111111] shadow-2xl lg:grid-cols-2">
          {/* Left half: ghost buddy */}
          <div className="relative min-h-[420px] w-full overflow-hidden border-b border-white/10 bg-[#0d0d0d] sm:min-h-[520px] lg:min-h-[580px] lg:border-b-0 lg:border-r">
            <GhostBuddy />
          </div>

          {/* Right half: 5-step lead form */}
          <div className="flex min-h-[520px] w-full flex-col justify-center p-6 sm:p-10 md:p-12 lg:min-h-[580px]">
            {step <= 5 && (
              <div className="mb-8 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                  STEP {step} OF 5
                </span>
                <div className="flex items-center gap-2" aria-label={`Step ${step} of 5`}>
                  {[1, 2, 3, 4, 5].map((dot) => (
                    <span
                      key={dot}
                      className={`h-2.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                        dot < step ? "w-2.5 bg-emerald-500" : dot === step ? "w-7 bg-[#E63922]" : "w-2.5 bg-white/15"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className={stepClass}>
                <StepHeading title="What do you need?" subtitle="Tap the service that best matches your project." />
                <div className="mt-7 flex flex-col gap-3">
                  {serviceOptions.map((option) => (
                    <ChoiceButton
                      key={option}
                      label={option}
                      selected={need === option}
                      onClick={() => select("need", option, 2)}
                    />
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={next(name.trim().length >= 2, "Please enter your name.", 3)} className={stepClass}>
                <StepHeading title="What's your name?" subtitle="So we know who we're speaking with." />
                <TextField
                  id="lead-name"
                  label="Full Name"
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Sharma"
                  value={name}
                  onChange={(e) => setField("name", e.target.value)}
                  error={error}
                />
                <SubmitButton>Continue</SubmitButton>
                <BackButton onClick={() => goTo(1)} />
              </form>
            )}

            {step === 3 && (
              <form
                onSubmit={next(email.trim().length > 0, "Please enter your email.", 4)}
                className={stepClass}
              >
                <StepHeading title="What's your email?" subtitle="Where should we send proposals and updates?" />
                <TextField
                  id="lead-email"
                  label="Email Address"
                  type="email"
                  autoComplete="email"
                  placeholder="alex@brand.com"
                  value={email}
                  onChange={(e) => setField("email", e.target.value)}
                  error={error}
                />
                <SubmitButton>Continue</SubmitButton>
                <BackButton onClick={() => goTo(2)} />
              </form>
            )}

            {step === 4 && (
              <div className={stepClass}>
                <StepHeading title="Are you a Creator or a Brand?" subtitle="Tap one so we route your inquiry to the right team." />
                <div className="mt-7 flex flex-col gap-3">
                  {roleOptions.map(({ label, desc }) => (
                    <ChoiceButton
                      key={label}
                      label={label}
                      desc={desc}
                      selected={userType === label}
                      onClick={() => select("userType", label, 5)}
                    />
                  ))}
                </div>
                <BackButton onClick={() => goTo(3)} />
              </div>
            )}

            {step === 5 && (
              <form onSubmit={handleSubmit} className={stepClass}>
                <StepHeading title="What's your WhatsApp number?" subtitle="Last step — we'll message you shortly to kick things off." />
                <div className="mt-7">
                  <label htmlFor="whatsapp-phone" className={labelClass}>WhatsApp Number</label>
                  <div className="mt-2.5 flex gap-2.5">
                    <label htmlFor="country-code" className="sr-only">Country code</label>
                    <select
                      id="country-code"
                      value={countryCode}
                      onChange={(e) => setField("countryCode", e.target.value)}
                      className="min-h-[54px] rounded-xl border border-white/10 bg-[#181818] px-3.5 text-sm font-medium text-white outline-none transition focus:border-[#E63922]"
                    >
                      {countryCodes.map((c) => (
                        <option key={c.code} value={c.code} className="bg-[#181818] text-white">
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <input
                      id="whatsapp-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      autoFocus
                      placeholder="98765 43210"
                      value={phone}
                      onChange={(e) => setField("phone", e.target.value)}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? "step-error" : undefined}
                      className={inputClass}
                    />
                  </div>
                  <ErrorText message={error} />
                </div>
                <SubmitButton disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                </SubmitButton>
                <BackButton onClick={() => goTo(4)} />
              </form>
            )}

            {step === 6 && (
              <div role="status" className={`flex min-h-[340px] flex-col items-center justify-center text-center ${stepClass}`}>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                  <Check size={32} strokeWidth={2.75} />
                </div>
                <h2 className="mt-6 font-display text-3xl font-semibold text-white sm:text-4xl">
                  Thank You! {name}.
                </h2>
                <p className="mt-3 max-w-sm text-sm leading-7 text-neutral-400">
                  <p>Our Team will Connect with you shortly.</p>
                   We've received your{" "}
                  <span className="text-white">{userType.toLowerCase()}</span> inquiry for{" "}
                  <span className="text-white">{need}</span> and will reach out on{" "}
                  <span className="text-white">{countryCode} {digits}</span> or{" "}
                  <span className="text-white">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-8 rounded-full border border-white/15 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:border-[#E63922] hover:text-[#f47a42]"
                >
                  Start Over
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateX(12px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}