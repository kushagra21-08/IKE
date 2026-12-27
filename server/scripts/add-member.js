// Usage: npm run member:add -- person@example.com "Full Name" admin
import { createPool } from '../src/db.js';
import { addMember } from '../src/users.js';

const [email, name, role = 'member'] = process.argv.slice(2);
if (!email?.includes('@') || !name) {
  console.error('Usage: npm run member:add -- <email> "<name>" [admin|finance|inventory|member]');
  process.exit(1);
}

const pool = createPool();
try {
  const member = await addMember(pool, { email, name, role });
  console.log(`Added ${member.email} as ${role}.`);
} catch (err) {
  console.error(`Could not add member: ${err.message}`);
  process.exitCode = 1;
} finally {
  await pool.end();
}
