
const BannerSection = ({count,resolvedCount}) => {
  return (
    <div className="max-w-[1440px] mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-8">
      
      <div className="w-full md:w-[700px] h-[250px] bg-gradient-to-r from-[#632EE3] to-[#9F62F2] rounded-xl text-white flex flex-col items-center justify-center">
        <h3 className=" font-bold mb-2">In Progress</h3>
        <p className="text-5xl font-bold">{count}</p>
      </div>

      <div className="w-full md:w-[700px] h-[250px] bg-gradient-to-r from-[#54CF68] to-[#00827A] rounded-xl text-white flex flex-col items-center justify-center">
        <h3 className="font-bold mb-2">Resolved</h3>
        <p className="text-5xl font-bold">{resolvedCount}</p>
      </div>

    </div>
  );
};

export default BannerSection;

