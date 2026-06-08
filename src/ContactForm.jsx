import { useState } from "react";
import styles from "./ContactForm.module.css";
import { useForm } from "react-hook-form";

function ContactForm() {
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);

    setIsSuccess(true);
    reset();

    setTimeout(() => {
      setIsSuccess(false);
    }, 5000);
  };

  return (
    <main className={styles.mainContainer}>
      <div
        className={`${styles.successMessage} ${isSuccess ? styles.active : ""}`}
        role="status"
        aria-live="polite"
        tabIndex="-1"
      >
        <div className={styles.messageHeader}>
          <img
            className={styles.messageIcon}
            src="./images/icon-success-check.svg"
            alt="Success Icon"
          />
          <p className={styles.messageTitle}>Message Sent!</p>
        </div>
        <p className={styles.messageText}>
          Thanks for completing the form. We'll be in touch soon!
        </p>
      </div>
      <form
        className={styles.formGrid}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <h1 className={styles.formHeading}>Contact Us</h1>
        <div
          className={`${styles.formElement} ${styles.firstNameElement} ${errors.firstName ? styles.error : ""}`}
        >
          <label className={styles.formLabel} htmlFor="firstName">
            First Name <span className={styles.formStar}>*</span>
          </label>
          <input
            className={`${styles.formInputText} ${styles.inputFirstName}`}
            {...register("firstName", { required: "This field is required" })}
            id="firstName"
            type="text"
            autoComplete="given-name"
            autoCapitalize="words"
            aria-describedby="firstNameError"
          />
          <span className={styles.formError} id="firstNameError" role="alert">
            {errors.firstName?.message}
          </span>
        </div>
        <div
          className={`${styles.formElement} ${styles.lastNameElement} ${errors.lastName ? styles.error : ""}`}
        >
          <label className={styles.formLabel} htmlFor="lastName">
            Last Name <span className={styles.formStar}>*</span>
          </label>
          <input
            className={`${styles.formInputText} ${styles.inputLastName}`}
            {...register("lastName", { required: "This field is required" })}
            id="lastName"
            type="text"
            autoComplete="family-name"
            autoCapitalize="words"
            aria-describedby="lastNameError"
          />
          <span className={styles.formError} id="lastNameError" role="alert">
            {errors.lastName?.message}
          </span>
        </div>
        <div
          className={`${styles.formElement} ${styles.emailElement} ${errors.email ? styles.error : ""}`}
        >
          <label className={styles.formLabel} htmlFor="email">
            Email Address <span className={styles.formStar}>*</span>
          </label>
          <input
            className={styles.formInputText}
            {...register("email", {
              required: "Please enter a valid email address",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address",
              },
            })}
            id="email"
            type="email"
            autoComplete="email"
            aria-describedby="emailError"
          />
          <span className={styles.formError} id="emailError" role="alert">
            {errors.email?.message}
          </span>
        </div>
        <fieldset
          className={`${styles.formElement} ${styles.queryElement} ${errors.queryType ? styles.error : ""}`}
        >
          <legend className={styles.formLabel}>
            Query Type <span className={styles.formStar}>*</span>
          </legend>
          <div className={styles.formQueryTypes}>
            <label className={styles.formQueryType} htmlFor="generalEnquiry">
              <input
                className={styles.formInputBox}
                value="general"
                {...register("queryType", {
                  required: "Please select a query type",
                })}
                type="radio"
                id="generalEnquiry"
                aria-describedby="radioError"
              />
              <span>General Enquiry</span>
            </label>
            <label className={styles.formQueryType} htmlFor="supportRequest">
              <input
                className={styles.formInputBox}
                value="support"
                {...register("queryType", {
                  required: "Please select a query type",
                })}
                type="radio"
                id="supportRequest"
                aria-describedby="radioError"
              />
              <span>Support Request</span>
            </label>
          </div>
          <span className={styles.formError} id="radioError" role="alert">
            {errors.queryType?.message}
          </span>
        </fieldset>
        <div
          className={`${styles.formElement} ${styles.messageElement} ${errors.message ? styles.error : ""}`}
        >
          <label className={styles.formLabel} htmlFor="message">
            Message <span className={styles.formStar}>*</span>
          </label>
          <textarea
            className={styles.formInputText}
            {...register("message", { required: "This field is required" })}
            id="message"
            rows="4"
            autoCapitalize="sentences"
            aria-describedby="messageError"
          ></textarea>
          <span className={styles.formError} id="messageError" role="alert">
            {errors.message?.message}
          </span>
        </div>
        <div
          className={`${styles.formElement} ${styles.consentElement} ${errors.consent ? styles.error : ""}`}
        >
          <div className={styles.consentRow}>
            <input
              className={`${styles.formInputBox} ${styles.consentInput}`}
              {...register("consent", {
                required:
                  "To submit this form, please consent to being contacted",
              })}
              id="consent"
              type="checkbox"
              aria-describedby="consentError"
            />
            <label className={styles.formLabel} htmlFor="consent">
              I consent to being contacted by the team
              <span className={styles.formStar}>*</span>
            </label>
          </div>
          <span className={styles.formError} id="consentError" role="alert">
            {errors.consent?.message}
          </span>
        </div>
        <button className={styles.submitButton} type="submit">
          Submit
        </button>
      </form>
    </main>
  );
}

export default ContactForm;
