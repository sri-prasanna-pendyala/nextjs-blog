export default function Custom404() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 data-testid="not-found-message" className="text-2xl font-bold">
        404 - Page Not Found
      </h1>
    </div>
  );
}