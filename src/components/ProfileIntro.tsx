const highlights = [
  { lead: "1st Prize", rest: "at the She Builds Hackathon" },
  { lead: "3+", rest: "internship experiences while still in college" },
  { lead: "2024–2028", rest: "B.Tech at SJCET Palai" },
  { lead: "React + Next.js", rest: "web development" },
];

const ProfileIntro = () => (
  <section aria-labelledby="profile-intro-title" className="bg-background px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
    <div className="mx-auto w-full max-w-7xl">
      <p className="text-xs font-medium uppercase tracking-[0.28em] text-muted-foreground sm:text-sm">
        Devi Manoj <span className="mx-2 text-border">·</span> Full Stack Developer
      </p>
      <h2 id="profile-intro-title" className="mt-5 text-4xl font-normal leading-tight sm:text-5xl md:text-6xl">
        I am Devi Manoj;
      </h2>

      <div className="mt-6 space-y-1 sm:mt-8" aria-label="Devi Manoj highlights">
        {highlights.map(({ lead, rest }) => (
          <p key={lead} className="text-xl leading-snug sm:text-2xl md:text-3xl lg:text-4xl">
            <span className="text-amber-400">{lead}</span>{" "}
            <span className="text-foreground/90">{rest}</span>
          </p>
        ))}
      </div>
    </div>
  </section>
);

export default ProfileIntro;