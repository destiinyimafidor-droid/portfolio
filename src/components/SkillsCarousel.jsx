import { useEffect, useRef } from "react";

export default function SkillsCarousel() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    
    let position = 0;
    let animationId;

    function move() {
      position -= 1; // speed
      track.style.transform = `translateX(${position}px)`;

      if (Math.abs(position) >= track.scrollWidth / 2) {
        position = 0;
      }

      animationId = requestAnimationFrame(move);
    }

    move();
    
    return () => cancelAnimationFrame(animationId);
  }, []);

  const skills = [
    "JavaScript",
    "ReactJs",
    "Node",
    "Express",
    "Bootstrap",
    "jQuery",
    "PHP",
    "MySQL",
    "MongoDB",
    "Git",
    "GitHub",
    "Figma",
  ];

  return (
    <div className="relative w-full overflow-hidden py-6">
      <div className="pointer-events-none absolute left-0 top-0 h-full w-32 bg-linear-to-r from-black to-transparent z-10"></div>

      <div className="pointer-events-none absolute right-0 top-0 h-full w-32 bg-linear-to-l from-black to-transparent z-10"></div>

      <div ref={trackRef} className="flex gap-4 w-max">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="bg-gray-800 text-gray-200 px-4 py-2 rounded-lg text-sm"
          >
            {skill}
          </div>
        ))}

        {skills.map((skill, i) => (
          <div
            key={"dup-" + i}
            className="bg-gray-800 text-gray-200 px-4 py-2 rounded-lg text-sm"
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}