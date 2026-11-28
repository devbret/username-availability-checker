export async function fetchSavedData() {
  const response = await fetch("/saved-data");
  return response.json();
}

export async function checkUsername(username) {
  const response = await fetch("/check", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ username: username }),
  });
  const data = await response.json();
  if (!response.ok || data.error) {
    throw new Error(data.error || "The check could not be completed.");
  }
  return data;
}
