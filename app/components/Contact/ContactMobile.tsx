"use client";

import { Turnstile } from "@marsidev/react-turnstile";
import { FormEvent, useId, useState } from "react";
import { Mail, Phone } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  project: string;
};

const initialFormState: FormState = {
  name: "",
  email: "",
  project: "",
};

const contactMethods = [
  {
    id: "email",
    label: "hello@urbanistica.wtf",
    icon: Mail,
    href: "mailto:hello@urbanistica.wtf",
  },
  {
    id: "phone",
    label: "+383 45 848 206",
    icon: Phone,
    href: "tel:+38345848206",
  },
];

export default function ContactMobile() {
  const nameId = useId();
  const emailId = useId();
  const projectId = useId();

  const [formState, setFormState] =
    useState<FormState>(initialFormState);

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    project: "",
  });

  const [isSending, setIsSending] = useState(false);

  const [status, setStatus] =
    useState<"idle" | "success" | "error">("idle");

  const [turnstileToken, setTurnstileToken] =
    useState("");

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const newErrors = {
      name: "",
      email: "",
      project: "",
    };

    let valid = true;

    if (!formState.name.trim()) {
      newErrors.name = "Please enter your name.";
      valid = false;
    }

    if (!formState.email.trim()) {
      newErrors.email = "Please enter your email.";
      valid = false;
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formState.email
      )
    ) {
      newErrors.email = "Please enter a valid email.";
      valid = false;
    }

    if (!formState.project.trim()) {
      newErrors.project =
        "Please tell us about your project.";
      valid = false;
    }

    setErrors(newErrors);

    if (!valid) return;

    try {
      setIsSending(true);
      setStatus("idle");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formState,
          turnstileToken,
        }),
      });

      if (response.ok) {
        setFormState({
          name: "",
          email: "",
          project: "",
        });

        setErrors({
          name: "",
          email: "",
          project: "",
        });

        setTurnstileToken("");
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="w-full bg-white text-black"
    >
      <div
        className="
          mx-auto
          w-full
          max-w-[390px]
          px-0
          pt-[58px]
          pb-[28px]
        "
      >
        {/* TITLE */}
        <h2
          className="
            mx-auto
            w-[275px]
            text-[16px]
            leading-none
            font-normal
          "
        >
          <span
            className="
              inline-block
              w-fit
              brand-gradient
              bg-clip-text
              text-transparent
            "
          >
            Let's bring your idea to life!
          </span>
        </h2>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="
            mx-auto
            mt-[28px]
            w-[275px]
          "
        >
          {/* NAME */}
          <div>
            <label
              htmlFor={nameId}
              className="
                block
                mb-[7px]
                text-[12px]
                leading-none
                font-normal
              "
            >
              What's your name?
            </label>

            <input
              id={nameId}
              type="text"
              value={formState.name}
              onChange={(e) => {
                setFormState({
                  ...formState,
                  name: e.target.value,
                });

                setErrors((prev) => ({
                  ...prev,
                  name: "",
                }));
              }}
              className="
                block
                w-[275px]
                h-[28px]
                bg-white
                border
                border-black/15
                px-[7px]
                text-[12px]
                outline-none
                focus:border-black
              "
            />

            {errors.name && (
              <p className="mt-[4px] text-[9px] text-[#A52E3F]">
                {errors.name}
              </p>
            )}
          </div>

          {/* EMAIL */}
          <div className="mt-[16px]">
            <label
              htmlFor={emailId}
              className="
                block
                mb-[7px]
                text-[12px]
                leading-none
                font-normal
              "
            >
              Your email address
            </label>

            <input
              id={emailId}
              type="email"
              value={formState.email}
              onChange={(e) => {
                setFormState({
                  ...formState,
                  email: e.target.value,
                });

                setErrors((prev) => ({
                  ...prev,
                  email: "",
                }));
              }}
              className="
                block
                w-[275px]
                h-[28px]
                bg-white
                border
                border-black/15
                px-[7px]
                text-[12px]
                outline-none
                focus:border-black
              "
            />

            {errors.email && (
              <p className="mt-[4px] text-[9px] text-[#A52E3F]">
                {errors.email}
              </p>
            )}
          </div>

          {/* PROJECT */}
          <div className="mt-[16px]">
            <label
              htmlFor={projectId}
              className="
                block
                mb-[7px]
                text-[12px]
                leading-none
                font-normal
              "
            >
              Tell us about your project shortly
            </label>

            <textarea
              id={projectId}
              maxLength={500}
              value={formState.project}
              onChange={(e) => {
                setFormState({
                  ...formState,
                  project: e.target.value,
                });

                setErrors((prev) => ({
                  ...prev,
                  project: "",
                }));
              }}
              className="
                block
                w-[275px]
                h-[28px]
                resize-none
                bg-white
                border
                border-black/15
                px-[7px]
                py-[5px]
                text-[12px]
                outline-none
                focus:border-black
              "
            />

            {errors.project && (
              <p className="mt-[4px] text-[9px] text-[#A52E3F]">
                {errors.project}
              </p>
            )}

            <p
              className="
                mt-[4px]
                w-[275px]
                text-right
                text-[8px]
                text-neutral-400
              "
            >
              {500 - formState.project.length}/500
            </p>
          </div>

          {/* SEND + CLOUDFLARE */}
          <div className="mt-[14px] w-[275px]">
            {/* SEND */}
            <button
              type="submit"
              disabled={isSending}
              className="
                flex
                h-[21px]
                w-[55px]
                items-center
                justify-center
                border
                bg-white
                text-[12px]
                leading-none
                font-normal
                text-black
                transition-all
                duration-300
                hover:bg-black
                hover:text-white
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
              style={{
                borderImage:
                  "linear-gradient(90deg,#A52E3F,#EE9E44,#94E3E7) 1",
              }}
            >
              {isSending ? "..." : "Send"}
            </button>

            {/* CLOUDFLARE */}
            <div
              className="
                mt-[8px]
                origin-left
                scale-[0.82]
              "
            >
              <Turnstile
                siteKey={
                  process.env
                    .NEXT_PUBLIC_TURNSTILE_SITE_KEY!
                }
                onSuccess={(token) =>
                  setTurnstileToken(token)
                }
              />
            </div>
          </div>

          {/* SUCCESS */}
          {status === "success" && (
            <p className="mt-[8px] text-[9px] text-[#0F8A5F]">
              ✓ Thanks! We'll get back to you within 24 hours.
            </p>
          )}

          {/* ERROR */}
          {status === "error" && (
            <p className="mt-[8px] text-[9px] text-[#A52E3F]">
              Something went wrong. Please try again.
            </p>
          )}
        </form>

        {/* CONTACT / LOCATION */}
        <div
          className="
            mx-auto
            mt-[47px]
            w-[275px]
          "
        >
          {/* WHERE + WORKING HOURS */}
          <div
            className="
              flex
              w-[275px]
              items-start
              justify-between
            "
          >
            {/* WHERE CREATIVITY LIVES */}
            <div>
              <h3
                className="
                  text-[12px]
                  leading-none
                  font-normal
                "
              >
                Where Creativity Lives
              </h3>

              <div
                className="mt-[5px] h-[1px] w-[105px]"
                style={{
                  background:
                    "linear-gradient(90deg,#A52E3F 0%,#EE9E44 55%,#94E3E7 100%)",
                }}
              />
            </div>

            {/* WORKING HOURS */}
            <div className="text-right">
              <h3
                className="
                  text-[12px]
                  leading-none
                  font-normal
                "
              >
                <span
                  className="
                    inline-block
                    w-fit
                    brand-gradient
                    bg-clip-text
                    text-transparent
                  "
                >
                  /working hours
                </span>
              </h3>

              <p
                className="
                  mt-[4px]
                  text-[12px]
                  leading-none
                  font-extralight
                "
              >
                every day: 9 am - 6 pm
              </p>
            </div>
          </div>

          {/* MAP */}
          <div
            className="
              mt-[17px]
              h-[238px]
              w-[275px]
              overflow-hidden
              border
              border-black/10
              bg-[#D9D9D9]
            "
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d615.518023229075!2d21.46665421219506!3d42.46051466936219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13548dcc944c3f83%3A0x14f7c9b45dc36700!2sUrbanistica!5e1!3m2!1sen!2s!4v1783956163447!5m2!1sen!2s"
              className="h-full w-full"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          {/* EMAIL + PHONE */}
          <div
            className="
              mt-[8px]
              flex
              w-[275px]
              items-center
              justify-between
            "
          >
            {contactMethods.map((method) => {
              const Icon = method.icon;

              return (
                <a
                  key={method.id}
                  href={method.href}
                  className="
                    flex
                    items-center
                    gap-[6px]
                    text-[12px]
                    leading-none
                    font-light
                    text-black
                  "
                >
                  {/* ICON */}
                  <span
                    className="
                      flex
                      h-[15px]
                      w-[15px]
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-black
                    "
                  >
                    <Icon
                      className="
                        h-[9px]
                        w-[9px]
                        text-white
                      "
                      strokeWidth={2}
                    />
                  </span>

                  {/* TEXT */}
                  {method.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}