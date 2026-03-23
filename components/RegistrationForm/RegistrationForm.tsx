"use client";

import { useState } from "react";
import Modal from "@/components/Modal/Modal";
import styles from "./RegistrationForm.module.css";

type Errors = Partial<Record<string, string>>;

export default function RegistrationForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [open, setOpen] = useState(false);

  const validate = (formData: FormData) => {
    const nextErrors: Errors = {};
    const required = ["name", "dob", "phone", "email", "address", "needs", "startDate"];
    required.forEach((key) => {
      if (!String(formData.get(key) ?? "").trim()) nextErrors[key] = "This field is required.";
    });
    if (!String(formData.get("consent") ?? "")) nextErrors.consent = "Consent is required.";
    return nextErrors;
  };

  return (
    <>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          const nextErrors = validate(formData);
          setErrors(nextErrors);
          if (Object.keys(nextErrors).length === 0) {
            event.currentTarget.reset();
            setOpen(true);
          }
        }}
      >
        <div className={styles.grid}>
          <label>Full name<input name="name" /></label>
          <label>Date of birth<input name="dob" type="date" /></label>
          <label>Phone<input name="phone" type="tel" /></label>
          <label>Email<input name="email" type="email" /></label>
          <label className={styles.full}>Address<input name="address" /></label>
          <label className={styles.full}>Care needs summary<textarea name="needs" rows={4} /></label>
          <label>Preferred start date<input name="startDate" type="date" /></label>
          <label className={styles.check}><input type="checkbox" name="consent" />I consent to data processing for care assessment.</label>
        </div>
        <ul className={styles.errors}>
          {Object.values(errors).map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
        <button type="submit">Submit registration</button>
      </form>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Registration received"
        message="Thank you. Our intake team will contact you shortly to complete your care assessment."
      />
    </>
  );
}
