export function getProfilePhoto() {
  return localStorage.getItem("profilePhoto") || "";
}

export function setProfilePhoto(dataUrl) {
  if (dataUrl) localStorage.setItem("profilePhoto", dataUrl);
  else localStorage.removeItem("profilePhoto");
}

export function getInitials(nameOrEmail) {
  if (!nameOrEmail) return "U";
  const parts = nameOrEmail.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}
