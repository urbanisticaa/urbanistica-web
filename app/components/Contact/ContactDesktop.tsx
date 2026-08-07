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

export default function Contact() {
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
const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
const [turnstileToken, setTurnstileToken] = useState("");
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
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)
) {
  newErrors.email = "Please enter a valid email.";
  valid = false;
}

if (!formState.project.trim()) {
  newErrors.project = "Please tell us about your project.";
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
      body: JSON.stringify(formState),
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
      className="
        bg-white
        text-black
        py-20
        px-6
        md:px-12
        lg:px-20
        scroll-mt-28
      "
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="grid grid-cols-12 items-start mb-12">

          <div className="col-span-12 lg:col-span-6">
            <h2
              className="
                brand-gradient
                text-[42px]
                leading-[1.15]
                tracking-[-0.02em]
                pb-2
              "
            >
              Let's bring your idea to life!
            </h2>
          </div>


          <div
            className="
              col-span-12
              lg:col-span-6
              flex
              justify-end
              gap-20
              translate-x-8
              mt-6
              lg:mt-0
            "
          >

            <div>
              <h3 className="text-2xl text-black">
                Where Creativity Lives
              </h3>

              <div
                className="mt-3 h-[2px] w-full"
                style={{
                  background:
                    "linear-gradient(90deg,#A52E3F 0%,#EE9E44 56%,#94E3E7 100%)",
                }}
              />
            </div>


            <div className="text-right">
              <h3 className="brand-gradient text-2xl">
                /working hours
              </h3>

              <p className="font-extralight text-lg mt-2">
                every day: 9 am - 6 pm
              </p>
            </div>

          </div>

        </div>


        {/* Main layout */}
        <div
          className="
            grid
            grid-cols-12
            gap-10
            items-start
          "
        >

        {/* Form */}
<form
  onSubmit={handleSubmit}
  className="
    col-span-12
    lg:col-span-6
    space-y-7
  "
>
  {/* Name */}
  <div>
    <label
      htmlFor={nameId}
      className="block text-xl mb-3"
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
        w-full
        h-[50px]
        bg-white
        border
        border-black/20
        px-4
        text-lg
        outline-none
        focus:border-black
      "
    />

    {errors.name && (
      <p className="mt-2 text-sm text-[#A52E3F]">
        {errors.name}
      </p>
    )}
  </div>

  {/* Email */}
  <div>
    <label
      htmlFor={emailId}
      className="block text-xl mb-3"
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
        w-full
        h-[50px]
        bg-white
        border
        border-black/20
        px-4
        text-lg
        outline-none
        focus:border-black
      "
    />

    {errors.email && (
      <p className="mt-2 text-sm text-[#A52E3F]">
        {errors.email}
      </p>
    )}
  </div>

  {/* Project */}
  <div>
  <label
    htmlFor={projectId}
    className="block text-xl mb-3"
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
      w-full
      h-[100px]
      resize-none
      bg-white
      border
      border-black/20
      px-4
      py-3
      text-lg
      outline-none
      focus:border-black
    "
  />

  {errors.project && (
    <p className="mt-2 text-sm text-[#A52E3F]">
      {errors.project}
    </p>
  )}

  <p className="mt-2 text-sm text-neutral-500 text-right">
    {500 - formState.project.length}/500 characters left
  </p>
</div>

<div className="flex flex-col items-start">
    
</div>
  <div className="flex items-center justify-between w-full mt-6">
  <button
    type="submit"
    disabled={isSending}
    className="
      w-32
      h-[50px]
      bg-white
      text-black
      text-xl
      border-2
      transition-all
      duration-300
      hover:bg-black
      hover:text-white
      disabled:opacity-60
      disabled:cursor-not-allowed
    "
    style={{
      borderImage:
        "linear-gradient(90deg,#A52E3F,#EE9E44,#94E3E7) 1",
    }}
  >
    {isSending ? "Sending..." : "Send"}
  </button>

  <Turnstile
    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
    onSuccess={(token) => setTurnstileToken(token)}
  />
</div>

{status === "success" && (
  <p className="mt-4 text-sm text-[#0F8A5F]">
    ✓ Thanks! We'll get back to you within 24 hours.
  </p>
)}

{status === "error" && (
  <p className="mt-4 text-sm text-[#A52E3F]">
    Something went wrong. Please try again.
  </p>
)}
</form>




          {/* Right side */}

          <div
            className="
              col-span-12
              lg:col-span-6
              flex
              flex-col
              items-end
              translate-x-8
            "
          >


            {/* Location box */}

            <div
  className="
    w-[500px]
    h-[500px]
    border
    border-black/10
    overflow-hidden
  "
>
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d615.518023229075!2d21.46665421219506!3d42.46051466936219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13548dcc944c3f83%3A0x14f7c9b45dc36700!2sUrbanistica!5e1!3m2!1sen!2s!4v1783956163447!5m2!1sen!2s"
    className="
      w-full
      h-full
    "
    loading="lazy"
    allowFullScreen
    referrerPolicy="strict-origin-when-cross-origin"
  />
</div>




            {/* Socials */}

            <div
              className="
                flex
                items-center
                gap-20
                mt-10
                w-[500px]
                justify-end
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
                      gap-3
                      text-lg
                      font-light
                      text-black
                    "
                  >

                    <span
                      className="
                        w-8
                        h-8
                        rounded-full
                        bg-black
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <Icon
                        className="
                          w-4
                          h-4
                          text-white
                        "
                      />
                    </span>

                    {method.label}

                  </a>
                );
              })}

            </div>

                      </div>

        </div>

      </div>

    </section>
  );
}