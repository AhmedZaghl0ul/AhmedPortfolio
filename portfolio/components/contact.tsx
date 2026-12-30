"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const EMAIL_ADDRESS = "a7m.zaghl0ul@gmail.com"

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [copied, setCopied] = useState(false)

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback: open mail client if clipboard API is unavailable
      window.location.href = `mailto:${EMAIL_ADDRESS}`
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("loading")

    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const res = await fetch("https://formspree.io/f/mgopndzb", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      })

      if (res.ok) {
        setStatus("success")
        form.reset()
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <div className="max-w-xl">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-[calc(100vw)] bg-slate-950/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:static lg:z-auto lg:mx-0 lg:mb-8 lg:w-auto lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
        <h2 className="text-base font-bold uppercase tracking-widest text-slate-200 sm:text-lg">
          Contact
        </h2>
      </div>
      <div className="mb-6">
        <h3 className="text-2xl font-medium text-slate-100">Get In Touch</h3>
        <p className="mt-2 text-slate-300/90 leading-relaxed">
          I&apos;m currently open to AI Engineering, Machine Learning, and Computer Vision opportunities. Whether you have a question, a role, or just want to say hi, feel free to reach out!
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3">
          <a
            href={`mailto:${EMAIL_ADDRESS}`}
            className="font-mono text-sm text-teal-300 hover:text-teal-200 transition-colors"
          >
            {EMAIL_ADDRESS}
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="ml-auto rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-teal-400/50 hover:text-teal-300"
          >
            {copied ? "Copied!" : "Copy email"}
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Honeypot field for Formspree spam protection */}
        <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-slate-200">
              Name
            </label>
            <Input
              id="name"
              name="name"
              required
              autoComplete="name"
              placeholder="Your name"
              className="border-slate-700 bg-slate-800/60 text-slate-100 placeholder:text-slate-400 focus:border-teal-300 focus:ring-teal-300"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-slate-200">
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="border-slate-700 bg-slate-800/60 text-slate-100 placeholder:text-slate-400 focus:border-teal-300 focus:ring-teal-300"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium text-slate-200">
            Message
          </label>
          <Textarea
            id="message"
            name="message"
            required
            placeholder="Hello! I'd like to discuss a project or opportunity..."
            className="min-h-[150px] border-slate-700 bg-slate-800/60 text-slate-100 placeholder:text-slate-400 focus:border-teal-300 focus:ring-teal-300"
          />
        </div>

        <Button
          type="submit"
          disabled={status === "loading"}
          className="bg-teal-300 font-semibold text-teal-950 hover:bg-teal-200 disabled:opacity-60"
        >
          {status === "loading" ? "Sending…" : "Send Message"}
        </Button>

        {status === "success" && (
          <p role="status" className="text-sm text-teal-300">
            ✓ Message sent! I&apos;ll get back to you soon.
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="text-sm text-red-400">
            Something went wrong. Please try again or email me directly at{" "}
            <a href={`mailto:${EMAIL_ADDRESS}`} className="underline hover:text-red-300">
              {EMAIL_ADDRESS}
            </a>
            .
          </p>
        )}
      </form>
    </div>
  )
}
