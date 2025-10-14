// ...existing code...
// Placeholder for UnsupportedFileTile component
export default function UnsupportedFileTile({ fileType, fileName }: { fileType: string; fileName: string }) {
  return (
    <div>
      <span role="img" aria-label="unsupported file">📄</span>
      <div>{fileName}</div>
      <div>Type: {fileType}</div>
    </div>
  );
}
