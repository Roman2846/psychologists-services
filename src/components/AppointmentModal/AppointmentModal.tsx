import type { Psychologist } from "../../types/psychologist";
import closeIcon from "../../assets/icons/close.svg";
import clockIcon from "../../assets/icons/clock.svg";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  appointmentSchema,
  type AppointmentFormData,
} from "../../utils/appointmentSchema";
import css from "./AppointmentModal.module.css";

interface AppointmentModalProps {
  psychologist: Psychologist;
  onClose: () => void;
}

export default function AppointmentModal({
  psychologist,
  onClose,
}: AppointmentModalProps) {
  const [isTimeOpen, setIsTimeOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState("00:00");

  const timeWrapperRef = useRef<HTMLDivElement>(null);

  const meetingTimes = ["09:00", "09:30", "10:00", "10:30"];

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<AppointmentFormData>({
    resolver: yupResolver(appointmentSchema),
    defaultValues: {
      name: "",
      phone: "",
      time: "00:00",
      email: "",
      comment: "",
    },
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    if (!isTimeOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        timeWrapperRef.current &&
        event.target instanceof Node &&
        !timeWrapperRef.current.contains(event.target)
      ) {
        setIsTimeOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isTimeOpen]);

  const onSubmit = () => {
    reset();
    setSelectedTime("00:00");
    setIsTimeOpen(false);
    onClose();
  };

  return (
    <div
      className={css.backdrop}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={css.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="appointment-title"
      >
        <button
          type="button"
          className={css.close}
          onClick={onClose}
          aria-label="Close modal"
        >
          <img src={closeIcon} alt="" width={32} height={32} />
        </button>

        <div className={css.modalContent}>
          <h2 id="appointment-title" className={css.title}>
            Make an appointment with a psychologists
          </h2>

          <p className={css.description}>
            You are on the verge of changing your life for the better. Fill out
            the short form below to book your personal appointment with a
            professional psychologist. We guarantee confidentiality and respect
            for your privacy.
          </p>

          <div className={css.psychologist}>
            <img
              className={css.avatar}
              src={psychologist.avatar_url}
              alt={psychologist.name}
              width={44}
              height={44}
            />

            <div>
              <p className={css.label}>Your psychologists</p>
              <p className={css.name}>{psychologist.name}</p>
            </div>
          </div>

          <form
            className={css.form}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <div className={css.field}>
              <input
                className={css.input}
                type="text"
                placeholder="Name"
                aria-label="Name"
                autoComplete="name"
                {...register("name")}
              />

              {errors.name && (
                <p className={css.error}>{errors.name.message}</p>
              )}
            </div>

            <div className={css.row}>
              <div className={css.field}>
                <input
                  className={css.input}
                  type="tel"
                  placeholder="+380"
                  aria-label="Phone"
                  autoComplete="tel"
                  {...register("phone")}
                />

                {errors.phone && (
                  <p className={css.error}>{errors.phone.message}</p>
                )}
              </div>

              <div className={css.timeWrapper} ref={timeWrapperRef}>
                <button
                  type="button"
                  className={css.timeButton}
                  onClick={() => setIsTimeOpen(!isTimeOpen)}
                  aria-expanded={isTimeOpen}
                  aria-label={`Meeting time: ${selectedTime}`}
                >
                  <span>{selectedTime}</span>
                  <img src={clockIcon} alt="" width={20} height={20} />
                </button>

                <input type="hidden" {...register("time")} />

                {errors.time && (
                  <p className={css.error}>{errors.time.message}</p>
                )}

                {isTimeOpen && (
                  <div className={css.timeDropdown}>
                    <p className={css.timeTitle}>Meeting time</p>

                    <ul className={css.timeList}>
                      {meetingTimes.map((time) => (
                        <li key={time}>
                          <button
                            type="button"
                            className={`${css.timeOption} ${
                              selectedTime === time ? css.activeTime : ""
                            }`}
                            onClick={() => {
                              setSelectedTime(time);
                              setValue("time", time, { shouldValidate: true });
                              setIsTimeOpen(false);
                            }}
                          >
                            {time.replace(":", " : ")}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className={css.field}>
              <input
                className={css.input}
                type="email"
                placeholder="Email"
                aria-label="Email"
                autoComplete="email"
                {...register("email")}
              />

              {errors.email && (
                <p className={css.error}>{errors.email.message}</p>
              )}
            </div>

            <div className={css.field}>
              <textarea
                className={css.textarea}
                placeholder="Comment"
                aria-label="Comment"
                {...register("comment")}
              />

              {errors.comment && (
                <p className={css.error}>{errors.comment.message}</p>
              )}
            </div>

            <button type="submit" className={css.submit}>
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
