import "./team-member-card.css";

/**
 * TeamMemberCard
 *
 * Props:
 *  - photoClassName  – CSS class(es) applied to the photo wrapper (carries background-image via existing CSS)
 *  - name            – full name string
 *  - role            – job title string
 */
export default function TeamMemberCard({ photoClassName, photoSrc, name, role, style }) {
  const cardStyle = {
    ...style,
    ...(photoSrc
      ? {
        backgroundImage: `url("${photoSrc}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
      : {}),
  };

  return (
    <div
      className={`team-member-card ${photoClassName ?? ""}`}
      style={cardStyle}
    >
      <img loading="lazy" decoding="async"
        className="team-member-card__text-bg"
        src="/generated-assets/vectors/337_238.png"
        alt=""
        aria-hidden="true"
      />
      <p className="team-member-card__name">{name}</p>
      <p className="team-member-card__role">{role}</p>
    </div>
  );
}
