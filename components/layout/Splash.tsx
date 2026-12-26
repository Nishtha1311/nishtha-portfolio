// Pure-CSS loading screen: fades itself out (see .splash in globals.css),
// so it never blocks the page if JavaScript is slow or fails.
// shortcut: shows on every full page load, add a sessionStorage check if that gets annoying.
export default function Splash() {
  return (
    <div
      aria-hidden="true"
      className="splash fixed inset-0 z-[100] flex flex-col items-center justify-center gap-10 bg-background motion-reduce:hidden"
    >
      <div className="grid grid-cols-2 gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`puzzle-tile puzzle-tile-${i}`} />
        ))}
      </div>
      <p className="text-2xl text-muted-foreground">
        &lt; <span className="font-script text-4xl text-primary">Nishtha Vatsa</span> /&gt;
      </p>
    </div>
  );
}
