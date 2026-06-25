import { useEffect, useState } from "react";

export const IntroAnimation = () => {
  const [stage, setStage] = useState<"in" | "out" | "done">("in");

  useEffect(() => {
    const t1 = setTimeout(() => setStage("out"), 1800);
    const t2 = setTimeout(() => setStage("done"), 2700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (stage === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-background grain transition-transform duration-[900ms] ease-[cubic-bezier(0.83,0,0.17,1)] ${
        stage === "out" ? "-translate-y-full" : "translate-y-0"
      }`}
      aria-hidden
    >
      <div className="absolute top-6 left-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground intro-fade-in">
        /// 0001 : Loading
      </div>
      <div className="absolute bottom-6 right-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground intro-fade-in">
        JVVMADEIT © 2026
      </div>

      <div className="relative overflow-hidden">
        <h1 className="font-display font-black uppercase tracking-tighter text-5xl md:text-8xl lg:text-9xl leading-none intro-reveal">
          JVVMADEIT
        </h1>
        <span className="intro-wipe absolute inset-0 bg-foreground" />
      </div>

      <div className="absolute left-0 right-0 bottom-0 h-[2px] bg-foreground origin-left intro-bar" />
    </div>
  );
};
