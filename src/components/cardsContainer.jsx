import Card from "./card";
import imageCal from "../assets/images/icon-calculator.svg";
import imageSup from "../assets/images/icon-supervisor.svg";
import imageTeam from "../assets/images/icon-team-builder.svg";
import imageKarma from "../assets/images/icon-karma.svg";

function CardsContainer() {
  const services = [
    {
      id: 1,
      title: "Supervisor",
      description: "Monitors activity to identify project roadblocks",
      img: imageSup,
      color: "bg-Cyan",
    },
    {
      id: 2,
      title: "Team Builder",
      description:
        "Scans our talent network to create the optimal team for your project",
      img: imageTeam,
      color: "bg-Red",
    },
    {
      id: 3,
      title: "Karma",
      description: "Regularly evaluates our talent to ensure quality",
      img: imageKarma,
      color: "bg-Orange",
    },
    {
      id: 4,
      title: "Calculator",
      description:
        "Uses data from past projects to provide better delivery estimates",
      img: imageCal,
      color: "bg-Blue",
    },
  ];

  return (
    <section className="flex flex-col gap-6 xl:flex-row xl:items-center xl:gap-8">
      <Card {...services[0]} />
      <div className="flex flex-col gap-6 xl:gap-8">
        <Card {...services[1]} />
        <Card {...services[2]} />
      </div>
      <Card {...services[3]} />
    </section>
  );
}
export default CardsContainer;
