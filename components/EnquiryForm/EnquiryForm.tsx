"use client";

import { useState } from "react";
import Modal from "@/components/Modal/Modal";
import styles from "./EnquiryForm.module.css";

export default function EnquiryForm() {
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  return (
    <>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          const fields = ["name", "phone", "email", "relation", "service", "message"];
          const invalid = fields.some((field) => !String(formData.get(field) ?? "").trim());
          if (invalid) {
            setError("Please complete all fields.");
            return;
          }
          setError("");
          event.currentTarget.reset();
          setOpen(true);
        }}
      >
        <label>Name<input name="name" /></label>
        <label>Phone<input name="phone" type="tel" /></label>
        <label>Email<input name="email" type="email" /></label>
        <label>Relation to care recipient<input name="relation" /></label>
        <label>Service of interest<input name="service" /></label>
        <label>Message<textarea name="message" rows={5} /></label>
        {error ? <p className={styles.error}>{error}</p> : null}
        <button type="submit">Send enquiry</button>
      </form>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Enquiry sent"
        message="A care advisor will respond with next steps and availability."
      />
    </>
  );
}
