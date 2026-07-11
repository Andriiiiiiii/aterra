import DeferredBackgroundNode from "../common/DeferredBackgroundNode";
import "./contact-backdrop.css";

const CONTACT_BACKDROP_IMAGE = "/generated-assets/backdown.webp";

export default function ContactBackdrop({ className = "", title = "image 41" }) {
  const classes = ["figma-node", "contact-backdrop", className].filter(Boolean).join(" ");

  return (
    <div className={classes} title={title} aria-hidden="true">
      <DeferredBackgroundNode
        className="figma-node contact-backdrop__image"
        backgroundSrc={CONTACT_BACKDROP_IMAGE}
      />
      <span className="contact-backdrop__gradient" />
    </div>
  );
}
