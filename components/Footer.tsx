export default function Footer() {
  return (
    <footer className="w-full border-t border-surface mt-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between text-sm text-muted">
        <p>Built with curiosity.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <span>Made with Next.js</span>
          <span>Deployed on Vercel</span>
        </div>
      </div>
    </footer>
  );
}
