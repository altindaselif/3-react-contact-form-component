# Contact Form Component 📬

A fully accessible, validated contact form built with **React** and **React Hook Form**. Features real-time error messages, a temporary success notification, and semantic HTML throughout.

## 🚀 Overview

The goal was to build a production-quality contact form with robust client-side validation. The form handles multiple input types (text, email, radio, checkbox, textarea), displays inline errors on submission, and shows a success toast that auto-dismisses after 5 seconds.

## 🔗 Links

- **Live Site:** [View Live Demo](https://altindaselif.github.io/3-react-contact-form-component/)
- **Code:** [View GitHub Repository](https://github.com/altindaselif/3-react-contact-form-component)

## 💡 Key Features

- **✅ Client-Side Validation:** All fields are required; the email field also validates format via regex.
- **🔔 Success Toast:** A status message appears on successful submission and disappears automatically after 5 seconds.
- **🔄 Form Reset:** The form clears itself after a successful submission using React Hook Form's `reset()`.
- **♿ Accessibility:** Includes `aria-describedby` on all inputs, `role="alert"` on error messages, `aria-live="polite"` on the success notification, and a `<fieldset>`/`<legend>` for the radio group.

## 🛠️ Technical Implementation

### 1. Form State Management with React Hook Form

Managing validation, errors, and submission across many fields manually would produce bloated state logic.

- **Solution:** `react-hook-form` handles registration, validation rules, error state, and reset in a single `useForm()` hook. Each input is connected via the `register` spread, keeping the component lean and the validation declarative.

### 2. Inline Validation Errors

Each field needs to show its own error message without triggering re-renders across the whole form.

- **Solution:** React Hook Form's `formState.errors` object is destructured and each field's error message is rendered conditionally via optional chaining (`errors.fieldName?.message`). Errors only appear after a submission attempt, which avoids overwhelming the user prematurely.

### 3. Auto-Dismissing Success Notification

The success toast should appear on submit and disappear on its own without user interaction.

- **Solution:** A `isSuccess` boolean state controls a CSS class that toggles the toast's visibility. A `setTimeout` resets the state to `false` after 5 seconds, automatically hiding the notification.

### 4. Accessible Radio Group

Radio buttons grouped without proper semantics are confusing for screen readers.

- **Solution:** The query type options are wrapped in a `<fieldset>` with a `<legend>`, giving the group a meaningful label. Both radio inputs share the same `register` call so React Hook Form treats them as a single field.

## 📸 Screenshots

- [View Desktop Version](./desktop-screenshot.png)
- [View Tablet Version](./tablet-screenshot.png)
- [View Mobile Version](./mobile-screenshot.png)

## 🧰 Built With

- **React 19**
- **React Hook Form**
- **CSS Modules**
- **Vite**

## ✍️ Author

- **LinkedIn:** [Elif Altındaş](https://www.linkedin.com/in/elifaltindas/)
- **Frontend Mentor:** [@altindaselif](https://www.frontendmentor.io/profile/altindaselif)
- **GitHub:** [@altindaselif](https://github.com/altindaselif)
