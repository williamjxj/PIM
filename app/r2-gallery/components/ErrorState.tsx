// ...existing code...
// Error state display for R2 Gallery
export default function ErrorState({ error }: { error: string }) {
  return <div style={{ color: 'red' }}>Error: {error}</div>;
}
