try {
  for (const key of ["theme", "accent", "state", "settings"]) {
    const previous = localStorage.getItem("pecunia." + key + ".v1");
    const current = "pecunia." + key + ".v2";
    if (previous !== null && localStorage.getItem(current) === null) localStorage.setItem(current, previous);
  }
  const savedTheme = localStorage.getItem("pecunia.theme.v2");
  document.documentElement.dataset.theme = ["light", "dark", "violet"].includes(savedTheme) ? savedTheme : "dark";
  document.documentElement.dataset.accent = localStorage.getItem("pecunia.accent.v2") || "lime";
} catch (error) {
  document.documentElement.dataset.theme = "dark";
  document.documentElement.dataset.accent = "lime";
}
