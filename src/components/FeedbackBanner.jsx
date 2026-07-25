import React from "react";

export default function FeedbackBanner({ feedback }) {
  if (!feedback) return null;

  return (
    <div
      className={`w-full text-center font-heading font-bold text-lg rounded-2xl px-4 py-3 shadow-dome border-2 animate-bounce-short
      ${feedback.type === "error" ? "bg-error-bg text-error-text border-error-text" : "bg-success-bg text-success-text border-success-text"}`}
    >
      {feedback.msg}
    </div>
  );
}
