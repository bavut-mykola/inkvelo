import { useState, type FormEvent } from "react";
import z from "zod";
import styles from "./contact.module.scss";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  email: z.string().trim().pipe(z.email("Enter a complete email address.")),
  subject: z.string().trim().min(1, "Enter a subject."),
  message: z.string().trim().min(1, "Enter a message."),
});

const fields = [
  { name: "name", label: "Name", placeholder: "Your name" },
  { name: "email", label: "Email address", placeholder: "Your email address" },
  { name: "subject", label: "Subject", placeholder: "What’s it about?" },
  { name: "message", label: "Message", placeholder: "Tell us what you have in mind." },
] as const;

type Field = keyof z.infer<typeof contactSchema>;

export default function Contact() {
  const [errors, setErrors] = useState<Partial<Record<Field, string[]>>>({});
  const [unavailable, setUnavailable] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = contactSchema.safeParse(Object.fromEntries(new FormData(form)));

    if (!result.success) {
      const { fieldErrors } = z.flattenError(result.error);
      setErrors(fieldErrors);
      const first = fields.find(({ name }) => fieldErrors[name]);
      if (first) form.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }

    setErrors({});
    setUnavailable(true);
  }

  function handleEdit(name: Field, value: string) {
    setUnavailable(false);
    if (!errors[name]) return;
    const result = contactSchema.shape[name].safeParse(value);
    if (result.success) setErrors({ ...errors, [name]: undefined });
  }

  return (
    <main className={styles.page}>
      <div className={styles.intro}>
        <h1>Let’s get<br />in touch.</h1>
        <p>Have a question about Inkvelo, an idea for a collaboration, or a suggestion? We’d love to hear from you.</p>
        <p className={styles.support}>
          Need technical help? <a href="/support">Visit Support →</a>
        </p>
      </div>

      <form className={styles.form} aria-labelledby="contact-heading" noValidate onSubmit={handleSubmit}>
        <h2 id="contact-heading">Send a message</h2>
        <div className={styles.fields}>
          {fields.map(({ name, label, placeholder }) => {
            const error = errors[name]?.[0];
            const id = `contact-${name}`;
            const props = {
              id,
              name,
              placeholder,
              required: true,
              "aria-invalid": Boolean(error),
              "aria-describedby": error ? `${id}-error` : undefined,
            };

            return (
              <div key={name}>
                <label htmlFor={id}>{label}</label>
                {name === "message" ? (
                  <textarea {...props} onChange={(event) => handleEdit(name, event.target.value)} />
                ) : (
                  <input
                    {...props}
                    type={name === "email" ? "email" : "text"}
                    autoComplete={name === "subject" ? undefined : name}
                    onChange={(event) => handleEdit(name, event.target.value)}
                  />
                )}
                {error && <p id={`${id}-error`} role="alert">{error}</p>}
              </div>
            );
          })}
        </div>
        {unavailable && (
          <p role="status">
            Sending isn’t available yet. Your draft is still here. Copy it before leaving this page.
          </p>
        )}
        <button type="submit">Send message</button>
      </form>
    </main>
  );
}
