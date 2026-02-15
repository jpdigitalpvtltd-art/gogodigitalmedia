export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Animated gradient orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#D32F2F]/8 blur-[120px] animate-orb-1" />
      <div className="absolute top-[40%] right-[-15%] w-[500px] h-[500px] rounded-full bg-[#D32F2F]/6 blur-[100px] animate-orb-2" />
      <div className="absolute bottom-[-10%] left-[30%] w-[700px] h-[700px] rounded-full bg-[#D32F2F]/5 blur-[140px] animate-orb-3" />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(211, 47, 47, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(211, 47, 47, 0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      
      {/* Floating particles / stars */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-[#D32F2F]/40"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `star-twinkle ${2 + Math.random() * 4}s ease-in-out ${Math.random() * 3}s infinite`,
          }}
        />
      ))}
      
      {/* Vignette overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0A0A0A_70%)]" />
    </div>
  );
}
