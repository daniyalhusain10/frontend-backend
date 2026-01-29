// app/(user)/page.js
import Page from "./home/page";

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
            <div className="relative z-10">
        <Page />
      </div>
    </main>
  );
}