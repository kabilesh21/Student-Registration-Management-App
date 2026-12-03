import { CheckCircle2, Download, FileJson, FileSpreadsheet, ShieldCheck } from 'lucide-react';

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function escapeCsv(value) {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Reports, data audit, and CSV/JSON export tab.
 */
export default function ReportsSection({ students }) {
  const missingAddressCount = students.filter(
    (s) => !s.address || s.address.trim() === '',
  ).length;
  const honorCount = students.filter((s) => parseFloat(s.gpa) >= 3.75).length;

  const handleExportCsv = () => {
    const headers = [
      'Student ID',
      'Full Name',
      'Email',
      'Phone',
      'Department',
      'Year',
      'GPA',
      'Enrollment Date',
      'Status',
      'Address',
    ];
    const rows = students.map((s) => [
      s.studentId,
      s.fullName,
      s.email,
      s.phone,
      s.department,
      s.year,
      s.gpa,
      s.enrollmentDate,
      s.status,
      s.address || '',
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCsv).join(','))
      .join('\n');

    downloadFile('students_export.csv', csv, 'text/csv;charset=utf-8;');
  };

  const handleExportJson = () => {
    downloadFile(
      'students_export.json',
      JSON.stringify(students, null, 2),
      'application/json',
    );
  };

  return (
    <section className="overview-container" aria-label="Reports and Exports">
      <div className="overview-split">
        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Export Student Registry</h2>
              <p className="card-subtitle">
                Download live TiDB Cloud student records in CSV or JSON format
              </p>
            </div>
          </div>

          <div className="report-actions-stack">
            <button
              type="button"
              className="leader-row"
              onClick={handleExportCsv}
              disabled={students.length === 0}
            >
              <div className="leader-left">
                <span className="kpi-icon-box" aria-hidden="true">
                  <FileSpreadsheet size={18} />
                </span>
                <div>
                  <div className="leader-name">Download CSV Spreadsheet</div>
                  <div className="leader-dept">
                    Excel &amp; Google Sheets compatible ({students.length} records)
                  </div>
                </div>
              </div>
              <span className="btn-card-pill">
                <Download size={13} />
                <span>CSV</span>
              </span>
            </button>

            <button
              type="button"
              className="leader-row"
              onClick={handleExportJson}
              disabled={students.length === 0}
            >
              <div className="leader-left">
                <span className="kpi-icon-box" aria-hidden="true">
                  <FileJson size={18} />
                </span>
                <div>
                  <div className="leader-name">Download JSON Backup</div>
                  <div className="leader-dept">
                    Full structured API payload snapshot
                  </div>
                </div>
              </div>
              <span className="btn-card-pill">
                <Download size={13} />
                <span>JSON</span>
              </span>
            </button>
          </div>
        </div>

        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Registry Data Quality Audit</h2>
              <p className="card-subtitle">
                Automated checks across your active TiDB Cloud dataset
              </p>
            </div>
          </div>

          <div className="leader-list">
            <div className="leader-row">
              <div className="leader-left">
                <span className="kpi-icon-box" aria-hidden="true">
                  <ShieldCheck size={18} />
                </span>
                <div>
                  <div className="leader-name">Unique ID &amp; Email Integrity</div>
                  <div className="leader-dept">
                    Enforced by MySQL UNIQUE constraints
                  </div>
                </div>
              </div>
              <span className="status-badge badge-active">Verified</span>
            </div>

            <div className="leader-row">
              <div className="leader-left">
                <span className="kpi-icon-box" aria-hidden="true">
                  <CheckCircle2 size={18} />
                </span>
                <div>
                  <div className="leader-name">Honor Roll Eligible (GPA &ge; 3.75)</div>
                  <div className="leader-dept">
                    Students qualifying for academic distinction
                  </div>
                </div>
              </div>
              <span className="leader-gpa">{honorCount}</span>
            </div>

            <div className="leader-row">
              <div className="leader-left">
                <span className="kpi-icon-box" aria-hidden="true">
                  <CheckCircle2 size={18} />
                </span>
                <div>
                  <div className="leader-name">Profiles Missing Address</div>
                  <div className="leader-dept">
                    Optional mailing address not yet filled
                  </div>
                </div>
              </div>
              <span className="status-badge badge-leave">{missingAddressCount}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
