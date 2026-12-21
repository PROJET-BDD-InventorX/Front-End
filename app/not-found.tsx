export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-4">
      <h1 className="mb-4 text-3xl font-bold">404 - Page Non Trouvée</h1>
      <p className="text-center text-muted-foreground">
        Désolé, la page que vous recherchez n&apos;existe pas.
      </p>
    </div>
  );
}
