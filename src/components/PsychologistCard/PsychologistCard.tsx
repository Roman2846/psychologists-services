import starIcon from "../../assets/icons/star.svg";
import heartIcon from "../../assets/icons/heart.svg";
import css from "./PsychologistCard.module.css";
import heartFilledIcon from "../../assets/icons/heart-filled.svg";
import { useState } from "react";
import toast from "react-hot-toast";
import type { Psychologist } from "../../types/psychologist";
import AppointmentModal from "../AppointmentModal/AppointmentModal";
import { useAuthStore } from "../../store/authStore";
import { useFavoritesStore } from "../../store/favoritesStore";

interface PsychologistCardProps {
  psychologist: Psychologist;
}

export default function PsychologistCard({
  psychologist,
}: PsychologistCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const isFavorite = useFavoritesStore((state) =>
    user
      ? (state.favorites[user.uid]?.includes(psychologist.id) ?? false)
      : false,
  );

  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const {
    name,
    avatar_url,
    experience,
    price_per_hour,
    rating,
    license,
    specialization,
    initial_consultation,
    about,
    reviews,
  } = psychologist;

  const handleFavorite = () => {
    if (!isAuthenticated || !user) {
      toast.error("Please log in to add psychologists to favorites.", {
        id: "favorites-auth-error",
      });
      return;
    }

    toggleFavorite(user.uid, psychologist.id);
  };

  return (
    <article className={css.card}>
      <div className={css.avatarWrapper}>
        <img
          className={css.avatar}
          src={avatar_url}
          alt={name}
          width={96}
          height={96}
          loading="lazy"
        />
        <span className={css.online} aria-hidden="true" />
      </div>

      <div className={css.content}>
        <div className={css.header}>
          <div>
            <p className={css.label}>Psychologist</p>
            <h2 className={css.name}>{name}</h2>
          </div>

          <div className={css.actions}>
            <div className={css.rating}>
              <img src={starIcon} alt="" width={16} height={16} />
              <span>Rating: {rating}</span>
            </div>

            <p className={css.price}>
              Price / 1 hour: <span>{price_per_hour}$</span>
            </p>

            <button
              type="button"
              className={`${css.favorite} ${isFavorite ? css.isFavorite : ""}`}
              onClick={handleFavorite}
              aria-label={
                isFavorite ? "Remove from favorites" : "Add to favorites"
              }
              aria-pressed={isFavorite}
            >
              <img
                className={css.heartDefault}
                src={heartIcon}
                alt=""
                width={26}
                height={26}
              />
              <img
                className={css.heartFilled}
                src={heartFilledIcon}
                alt=""
                width={26}
                height={26}
              />
            </button>
          </div>
        </div>

        <div className={css.details}>
          <ul className={css.detailsRow}>
            <li>
              Experience: <span>{experience}</span>
            </li>
            <li>
              License: <span>{license}</span>
            </li>
          </ul>

          <ul className={css.detailsRow}>
            <li>
              Specialization: <span>{specialization}</span>
            </li>
            <li>
              Initial consultation: <span>{initial_consultation}</span>
            </li>
          </ul>
        </div>

        <p className={css.about}>{about}</p>

        {!isExpanded ? (
          <button
            type="button"
            className={css.readMore}
            onClick={() => setIsExpanded(true)}
          >
            Read more
          </button>
        ) : (
          <div className={css.expanded}>
            <ul className={css.reviews}>
              {reviews.map((review, index) => (
                <li key={index} className={css.review}>
                  <div className={css.reviewHeader}>
                    <div className={css.reviewAvatar}>
                      {review.reviewer.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <p className={css.reviewer}>{review.reviewer}</p>

                      <div className={css.reviewRating}>
                        <img src={starIcon} alt="" width={16} height={16} />
                        <span>{review.rating.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>

                  <p className={css.reviewComment}>{review.comment}</p>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={css.appointment}
              onClick={() => setIsAppointmentOpen(true)}
            >
              Make an appointment
            </button>
          </div>
        )}
      </div>

      {isAppointmentOpen && (
        <AppointmentModal
          psychologist={psychologist}
          onClose={() => setIsAppointmentOpen(false)}
        />
      )}
    </article>
  );
}
