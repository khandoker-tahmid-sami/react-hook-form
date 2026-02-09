# React Hook Form Project

A React application demonstrating form management with [React Hook Form](https://react-hook-form.com/), featuring user registration and login forms with validation, dynamic fields, and reusable components.

## Features

- **Registration Form** with file upload, dynamic social media fields (add/remove at runtime), and field-level validation
- **Login Form** with email/password authentication and custom error handling via `setError()`
- **Dynamic Field Arrays** using `useFieldArray` for managing repeatable form sections
- **Reusable Components** (`Field`, `FieldSet`) for consistent form layout and error display
- Styled with **Tailwind CSS v4**

## Tech Stack

| Tool            | Version |
| --------------- | ------- |
| React           | 19.2    |
| React Hook Form | 7.71    |
| Tailwind CSS    | 4.1     |
| Vite            | 7.2     |
| ESLint          | 9.39    |

## Project Structure

```
src/
├── components/
│   ├── Field.jsx          # Reusable form field with label and error display
│   └── FieldSet.jsx       # Reusable fieldset grouping component
├── forms/
│   ├── LoginForm.jsx      # Login form with validation
│   └── RegistrationForm.jsx # Registration form with dynamic social fields
├── App.jsx                # Main app component
├── index.css              # Tailwind CSS imports
└── main.jsx               # Entry point
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

```bash
git clone <repository-url>
cd react-hook-form-project
npm install
```

### Development

```bash
npm run dev
```

Opens the app at `http://localhost:5173` with hot module replacement.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## React Hook Form Concepts Demonstrated

- `useForm()` for form state, validation, and submission
- `register()` for binding inputs with validation rules (required, minLength)
- `useFieldArray()` for dynamically adding/removing social media handle fields
- `handleSubmit()` for validated form submission
- `setError()` for programmatic/server-side error setting
- `formState.errors` for field-level and root-level error display
