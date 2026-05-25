import Particles from "react-tsparticles";

function ParticlesBackground() {
  return (
    <Particles
      options={{
        particles: {
          number: {
            value: 40,
          },

          size: {
            value: 2,
          },

          move: {
            speed: 0.5,
          },

          opacity: {
            value: 0.3,
          },

          color: {
            value: "#ff4fa3",
          },
        },

        background: {
          color: "transparent",
        },
      }}

      className="fixed inset-0 -z-10"
    />
  );
}

export default ParticlesBackground;