import { Download } from '@gov-ido/gov-components';

export default function DownloadPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Download</h1>
      <Download
        filename="application-form.pdf"
        href="/files/application-form.pdf"
        fileSize="245 KB"
        fileType="PDF"
        description="Complete application form for new applicants"
      />
      <div style={{ marginTop: '16px' }}>
        <Download
          filename="income-guidelines-2025.xlsx"
          href="/files/income-guidelines-2025.xlsx"
          fileSize="128 KB"
          fileType="XLSX"
        />
      </div>
    </main>
  );
}
