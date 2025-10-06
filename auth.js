// Database user simulation
const users = [
  { username: "admin", password: "1234" },
  { username: "filbert", password: "abcd" },
];

// Login function
export function login(username, password) {
  const user = users.find((u) => u.username === username && u.password === password);

  if (user) {
    return { success: true, message: "Login successful ✅", user: user.username };
  } else {
    return { success: false, message: "Username or password is wrong ❌" };
  }
}
