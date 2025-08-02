function Card({ title, description, img, color }) {
  return (
    <div className=" text-Grey-400 rounded-sm p-6 h-[222px] shadow-xl relative overflow-hidden xl:max-w-[350px] ">
      <div className={`${color} h-1 w-full absolute top-0 left-0`}></div>
      <h2 className="font-semibold text-[1.25rem] text-Grey-500 mb-2">
        {title}
      </h2>
      <p className="text-sm">{description}</p>
      <img src={img} alt={title} className="absolute right-8 bottom-8 " />
    </div>
  );
}
export default Card;
