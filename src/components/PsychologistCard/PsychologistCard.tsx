import starIcon from "../../assets/icons/star.svg";
import heartIcon from "../../assets/icons/heart.svg";
import css from "./PsychologistCard.module.css";
import heartFilledIcon from "../../assets/icons/heart-filled.svg";

interface PsychologistCardProps {
  psychologist: {
    name: string;
    avatar_url: string;
    experience: string;
    reviews: unknown[];
    price_per_hour: number;
    rating: number;
    license: string;
    specialization: string;
    initial_consultation: string;
    about: string;
  };
}

export default function PsychologistCard({
  psychologist,
}: PsychologistCardProps) {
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
  } = psychologist;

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
              className={css.favorite}
              aria-label="Add to favorites"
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

        <button type="button" className={css.readMore}>
          Read more
        </button>
      </div>
    </article>
  );
}
