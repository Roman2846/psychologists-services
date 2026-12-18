import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { registerSchema, loginSchema } from "../../utils/authSchema";
import { registerUser, loginUser } from "../../services/auth";
import { FirebaseError } from "firebase/app";

import closeIcon from "../../assets/icons/close.svg";
import eyeIcon from "../../assets/icons/eye.svg";
import eyeOffIcon from "../../assets/icons/eye-off.svg";

import styles from "./AuthModal.module.css";

interface AuthModalProps {
  mode: "register" | "login";
  onClose: () => void;
}

interface AuthFormData {
  name?: string;
  email: string;
  password: string;
}

export default function AuthModal({ mode, onClose }: AuthModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");

  const isRegister = mode === "register";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormData>({
    resolver: yupResolver(isRegister ? registerSchema : loginSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const onSubmit = async (data: AuthFormData) => {
    setAuthError("");

    try {
      if (isRegister) {
        await registerUser(data.name ?? "", data.email, data.password);
      } else {
        await loginUser(data.email, data.password);
      }

      reset();
      onClose();
    } catch (error) {
      if (error instanceof FirebaseError) {
        switch (error.code) {
          case "auth/email-already-in-use":
            setAuthError("This email is already registered.");
            break;

          case "auth/invalid-credential":
          case "auth/user-not-found":
          case "auth/wrong-password":
            setAuthError("Invalid email or password.");
            break;

          case "auth/weak-password":
            setAuthError("Password is too weak.");
            break;

          case "auth/network-request-failed":
            setAuthError("Network error. Please try again.");
            break;

          case "auth/too-many-requests":
            setAuthError("Too many attempts. Please try again later.");
            break;

          default:
            setAuthError("Authentication failed. Please try again.");
        }
      } else {
        setAuthError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div
      className={styles.backdrop}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
      >
        <button
          className={styles.close}
          type="button"
          onClick={onClose}
          aria-label="Close modal"
        >
          <img src={closeIcon} alt="" />
        </button>

        <div className={styles.modalContent}>
          <h2 id="auth-title" className={styles.title}>
            {isRegister ? "Registration" : "Log In"}
          </h2>

          <p className={styles.description}>
            {isRegister
              ? "Thank you for your interest in our platform! In order to register, we need some information. Please provide us with the following information."
              : "Welcome back! Please enter your credentials to access your account and continue your search for a psychologist."}
          </p>

          <form
            className={styles.form}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            {isRegister && (
              <div className={styles.field}>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Name"
                  aria-label="Name"
                  aria-invalid={!!errors.name}
                  autoComplete="name"
                  {...register("name")}
                />

                {errors.name && (
                  <p className={styles.error}>{errors.name.message}</p>
                )}
              </div>
            )}

            <div className={styles.field}>
              <input
                className={styles.input}
                type="email"
                placeholder="Email"
                aria-label="Email"
                aria-invalid={!!errors.email}
                autoComplete="email"
                {...register("email")}
              />

              {errors.email && (
                <p className={styles.error}>{errors.email.message}</p>
              )}
            </div>

            <div className={styles.field}>
              <div className={styles.passwordWrapper}>
                <input
                  className={`${styles.input} ${styles.passwordInput}`}
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  aria-label="Password"
                  aria-invalid={!!errors.password}
                  autoComplete={
                    isRegister ? "new-password" : "current-password"
                  }
                  {...register("password")}
                />

                <button
                  className={styles.togglePassword}
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <img src={showPassword ? eyeIcon : eyeOffIcon} alt="" />
                </button>
              </div>

              {errors.password && (
                <p className={styles.error}>{errors.password.message}</p>
              )}
            </div>

            {authError && (
              <p className={styles.error} role="alert">
                {authError}
              </p>
            )}

            <button
              className={styles.submit}
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Please wait..."
                : isRegister
                  ? "Sign Up"
                  : "Log In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
