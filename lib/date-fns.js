export function format(date, formatStr) {
  if (!date) return ""

  const options = {
    PPP: {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  }

  return date.toLocaleDateString("en-US", options[formatStr] || options.PPP)
}
