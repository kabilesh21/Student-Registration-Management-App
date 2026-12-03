import { getPool, initializeDatabase, isDatabaseConfigured } from '../config/db.js';

const SEED_STUDENTS = [
  [
    'STU-2026-001',
    'Emily Carter',
    'emily.carter@edumint.edu',
    '+1 (555) 234-8910',
    'Computer Science',
    '3rd Year',
    3.88,
    '2024-09-02',
    'Active',
    '420 Parkview Ave, Boston, MA',
  ],
  [
    'STU-2026-002',
    'Marcus Chen',
    'marcus.chen@edumint.edu',
    '+1 (555) 391-4421',
    'Data Science',
    '4th Year',
    3.92,
    '2023-09-04',
    'Active',
    '88 Harbor St, Seattle, WA',
  ],
  [
    'STU-2026-003',
    'Sophia Patel',
    'sophia.patel@edumint.edu',
    '+1 (555) 612-7830',
    'Information Technology',
    '2nd Year',
    3.74,
    '2025-09-01',
    'Active',
    '15 Cedar Lane, Austin, TX',
  ],
  [
    'STU-2026-004',
    'Daniel Brooks',
    'daniel.brooks@edumint.edu',
    '+1 (555) 480-9123',
    'Electrical Engineering',
    '3rd Year',
    3.45,
    '2024-09-02',
    'On Leave',
    '709 Maple Rd, Chicago, IL',
  ],
  [
    'STU-2026-005',
    'Aisha Rahman',
    'aisha.rahman@edumint.edu',
    '+1 (555) 774-5502',
    'Business Administration',
    '4th Year',
    3.95,
    '2023-09-04',
    'Graduated',
    '302 Lexington Ave, New York, NY',
  ],
  [
    'STU-2026-006',
    'Liam O’Connor',
    'liam.oconnor@edumint.edu',
    '+1 (555) 892-1340',
    'Mechanical Engineering',
    '1st Year',
    3.61,
    '2026-09-01',
    'Active',
    '54 Summit Blvd, Denver, CO',
  ],
];

async function run() {
  if (!isDatabaseConfigured()) {
    console.error(
      'Database credentials missing. Populate server/.env with your TiDB Cloud details first.',
    );
    process.exit(1);
  }

  const result = await initializeDatabase();
  console.log(
    `Connected to ${result.host} — database "${result.database}" and table "students" are ready.`,
  );

  if (process.argv.includes('--seed')) {
    const pool = getPool();
    await pool.query(
      `INSERT IGNORE INTO students
       (student_id, full_name, email, phone, department, academic_year, gpa, enrollment_date, status, address)
       VALUES ?`,
      [SEED_STUDENTS],
    );
    console.log('Seeded initial sample student records (skipped existing duplicates).');
  }

  await getPool().end();
}

run().catch((err) => {
  console.error('Failed to initialize database:', err.message);
  process.exit(1);
});
