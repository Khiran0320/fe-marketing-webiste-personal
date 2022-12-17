export function regionToURI(region) {
  if (region === "Canada") return "ca";
  if (region === "European Union") return "eu";
  if (region === "United Kingdom") return "uk";
  if (region === "Liechtenstein") return "li";
  if (region === "United States") return "us";
  if (region === "Rest of the World") return "un";
}
