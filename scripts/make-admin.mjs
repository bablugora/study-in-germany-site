import { DatabaseSync } from "node:sqlite";
import { resolve } from "node:path";

const email = process.argv[2]?.trim().toLowerCase();
if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error("Usage: npm run make-admin -- user@example.com");
  process.exitCode = 1;
} else {
  const database = new DatabaseSync(
    resolve(process.cwd(), "data", "wegweiser.sqlite"),
  );
  const result = database
    .prepare("UPDATE users SET role = 'admin' WHERE email = ?")
    .run(email);

  if (result.changes === 0) {
    console.error("No account found. Register the account on the website first.");
    process.exitCode = 1;
  } else {
    console.log(`Admin access granted to ${email}. Sign out and sign in again.`);
  }
  database.close();
}
