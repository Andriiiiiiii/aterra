import { cloneElement } from "react";

const MULTILINE_TEXT_STYLE = {
  whiteSpace: "pre-line",
  overflowWrap: "anywhere",
};

function appendClassName(baseClassName, nextClassName) {
  return [baseClassName, nextClassName].filter(Boolean).join(" ");
}

function mergeStyle(baseStyle, nextStyle) {
  if (baseStyle && nextStyle) {
    return { ...baseStyle, ...nextStyle };
  }

  return nextStyle || baseStyle;
}

export default function PerspectiveProject({
  projectId,
  wrapperTitle,
  backgroundNode,
  photoNode,
  heading,
  descriptionLines,
  projectRef,
  className,
  style,
  backgroundRef,
  backgroundStyle,
  photoRef,
  photoStyle,
}) {
  const backgroundElement = cloneElement(backgroundNode, {
    ref: backgroundRef,
    className: appendClassName(backgroundNode.props.className, "perspective-project__background"),
    style: mergeStyle(backgroundNode.props.style, backgroundStyle),
  });

  const photoElement = cloneElement(photoNode, {
    ref: photoRef,
    className: appendClassName(photoNode.props.className, "perspective-project__photo"),
    style: mergeStyle(photoNode.props.style, photoStyle),
  });

  return (
    <div
      ref={projectRef}
      className={appendClassName("perspective-project", className)}
      data-component="PerspectiveProject"
      data-project={projectId}
      title={wrapperTitle || heading.text}
      style={style}
    >
      {backgroundElement}
      <p className={`figma-node ${heading.className}`} title={heading.title} style={MULTILINE_TEXT_STYLE}>{heading.text}</p>
      {descriptionLines.map((line) => (
        <p key={line.className} className={`figma-node ${line.className}`} title={line.title} style={MULTILINE_TEXT_STYLE}>{line.text}</p>
      ))}
      {photoElement}
    </div>
  );
}
