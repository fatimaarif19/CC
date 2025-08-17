import "./index.css";
import FuzzyText from "./blocks/TextAnimations/FuzzyText/FuzzyText.jsx";
  
export default function Home() {
  return (
    <div className="bg-gray-900 text-white">
      <section
        className="relative h-screen flex flex-col justify-center items-center text-center pt-20"
        style={{
          backgroundImage:  "url('/background.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-9xl font-extrabold text-[#c1ff72] neon-glow">
          <FuzzyText 
            baseIntensity={0.2} 
            hoverIntensity={0.5} 
            enableHover={true}>
          CODECHEF
          </FuzzyText>
        </h1>
        <h2 className="text-3xl mt-4 font-bold neon-glow">
          ZHCET CHAPTER
        </h2>
      </section>

      <section className="py-20 px-6">
        <h2 className="text-5xl text-[#c1ff72] text-center font-extrabold mb-12 neon-glow">
          EXPLORE
        </h2>

        <div className="grid grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-[#c1ff72] text-black rounded-lg p-6 text-center ">
            <h3 className="font-bold mb-2 italic">Events & Workshops</h3>
            <p>
              Web development, Python, DSA workshops and more to aid you in your tech journey.
            </p>
          </div>
          <div className="bg-[#c1ff72] text-black rounded-lg p-6 text-center ">
            <h3 className="font-bold mb-2 italic">Social Media</h3>
            <p>
              Exciting reels, gorgeous graphics, and engaging posts from our social media team!
            </p>
          </div>
          <div className="bg-[#c1ff72] text-black rounded-lg p-6 text-center ">
            <h3 className="font-bold mb-2 italic">Competitions</h3>
            <p>
              Code-a-thons, Hackathons, Ideathons and many more opportunities for your coding skills.
            </p>
          </div>
          <div className="bg-[#c1ff72] text-black rounded-lg p-6 text-center ">
            <h3 className="font-bold mb-2 italic">Editorial Magazine</h3>
            <p>
              CodeChef’s own Editorial Magazine, by students, for students.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
