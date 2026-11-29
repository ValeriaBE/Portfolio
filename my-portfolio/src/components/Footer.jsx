export default function Footer() {
  return (
    <footer className="text-zinc-400 text-xs font-mono pt-8 border-t border-zinc-200/80">
      <p>
        &copy; {new Date().getFullYear()} Valeria Berrocal · Built with React &amp;
        Tailwind CSS.
      </p>
    </footer>
  );
}