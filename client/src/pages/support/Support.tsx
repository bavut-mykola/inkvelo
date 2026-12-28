import { useRef, useState, type FormEvent } from "react";
import z from "zod";
import styles from "./support.module.scss";

const resources = [
  { title: "Help Center", description: "Browse help by area, from setup to export.", href: "/help-center" },
  { title: "Documentation", description: "Look up Inkvelo tools, settings and workflows.", href: "/documentation" },
  { title: "FAQ", description: "Find quick answers to common questions.", href: "/faq" },
];

const topics = [
  "General question",
  "Technical issue",
  "Account issue",
  "Billing question",
  "Bug report",
  "Feature suggestion",
  "Other",
];

const requestSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
  topic: z.enum(topics, "Select a topic."),
  subject: z.string().trim().min(1, "Enter a subject."),
  message: z.string().trim().min(1, "Enter a message."),
});

type Field = keyof z.infer<typeof requestSchema>;

function RequestForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string[]>>>({});
  const [unavailable, setUnavailable] = useState(false);
  const [filename, setFilename] = useState("");
  const attachment = useRef<HTMLInputElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = requestSchema.safeParse(Object.fromEntries(new FormData(form)));
    setUnavailable(result.success);
    if (result.success) {
      setErrors({});
      return;
    }

    setErrors(z.flattenError(result.error).fieldErrors);
    const first = form.elements.namedItem(String(result.error.issues[0].path[0]));
    if (first instanceof HTMLElement) first.focus();
  }

  function field(name: Field) {
    return {
      id: `support-${name}`,
      name,
      required: true,
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `error-${name}` : undefined,
      onChange(event: FormEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
        setUnavailable(false);
        if (errors[name] && requestSchema.shape[name].safeParse(event.currentTarget.value).success) {
          setErrors({ ...errors, [name]: undefined });
        }
      },
    };
  }

  function error(name: Field) {
    return errors[name] && <p role="alert" id={`error-${name}`}>{errors[name][0]}</p>;
  }

  function chooseOrRemove() {
    const input = attachment.current;
    if (!input) return;
    if (filename) {
      input.value = "";
      setFilename("");
      setUnavailable(false);
    } else {
      input.click();
    }
  }

  return (
    <form className={styles.form} aria-labelledby="request-heading" noValidate onSubmit={submit}>
      <h2 id="request-heading">Send a support request</h2>
      <p>All fields are required except the attachment.</p>
      <div className={styles.fields}>
        <div>
          <label htmlFor="support-name">Name</label>
          <input {...field("name")} autoComplete="name" placeholder="Your name" />
          {error("name")}
        </div>
        <div>
          <label htmlFor="support-email">Email address</label>
          <input {...field("email")} type="email" autoComplete="email" placeholder="you@example.com" />
          {error("email")}
        </div>
        <div>
          <label htmlFor="support-topic">Topic</label>
          <select {...field("topic")} defaultValue="">
            <option value="" disabled hidden>Select a topic</option>
            {topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
          {error("topic")}
        </div>
        <div>
          <label htmlFor="support-subject">Subject</label>
          <input {...field("subject")} placeholder="Briefly describe your request" />
          {error("subject")}
        </div>
        <div>
          <label htmlFor="support-message">Message</label>
          <textarea
            {...field("message")}
            placeholder="Tell us what happened, what you expected, and how we can reproduce it."
          />
          {error("message")}
        </div>
      </div>
      <div className={styles.attachment}>
        <span id="attachment-label">Attachment (optional)</span>
        <input
          hidden
          type="file"
          ref={attachment}
          aria-labelledby="attachment-label"
          onChange={(event) => {
            setFilename(event.target.files?.[0]?.name ?? "");
            setUnavailable(false);
          }}
        />
        <button
          type="button"
          className={styles.secondary}
          aria-describedby="attachment-label attachment-description"
          onClick={chooseOrRemove}
        >
          {filename ? "Remove" : "Choose file"}
        </button>
        <p
          id="attachment-description"
          aria-live="polite"
          className={filename ? styles.filename : undefined}
        >
          {filename || "Add a screenshot or file that helps explain the issue."}
        </p>
      </div>
      {unavailable && (
        <p role="status">
          Sending isn’t available yet. Your request hasn’t been sent.
          {filename && " Your attachment hasn’t been uploaded."} Copy your draft before leaving this page.
        </p>
      )}
      <button type="submit" className={styles.primary}>Submit request</button>
    </form>
  );
}

export default function Support() {
  return (
    <main className={styles.page}>
      <header>
        <h1>We’re here to help.</h1>
        <p>Find an answer or send us the details of your request.</p>
      </header>
      <div className={styles.support}>
        <section className={styles.resources}>
          <h2>Find an answer</h2>
          <nav aria-label="Support resources">
            {resources.map(({ title, description, href }) => (
              <a key={href} href={href}>
                <strong>{title}</strong>
                <span aria-hidden="true">→</span>
                <p>{description}</p>
              </a>
            ))}
          </nav>
          <h3>Before you send</h3>
          <p>For a technical issue, include the steps that led to it and what you expected to happen. Leave out passwords and payment details.</p>
        </section>
        <RequestForm />
      </div>
    </main>
  );
}
