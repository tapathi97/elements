import Floating3DCardElement from "@/components/Floating3DCardElement";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 overflow-hidden relative selection:bg-cyan-500/30">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.1),transparent_50%)]" />
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      <div className="z-10 flex flex-col items-center gap-12 p-4">
        <Floating3DCardElement
          title="KRISHNA PRASAD"
          tagline="Zero-G Interface"
          description="A 3D reactive element that responds to your presence. Built with Framer Motion."
          price="v1.0"
          gradient="from-cyan-500 to-blue-600"
        />
      </div>
    </main>
  );
}
