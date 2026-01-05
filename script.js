function generate() {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let password = "";

  for (let i = 0; i < 8; i++) {
    const random = Math.floor(Math.random() * chars.length);
    password += chars[random];
  }

  document.getElementById("password").value = password;
}
