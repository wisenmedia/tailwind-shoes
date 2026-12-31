import nike1 from "../assets/n1-min.png";
function ShoeDetail() {
  return (
    <div className="flex flex-col lg:flex-row-reverse space-y-4 ">
      {/*shoe image*/}
      <div className="flex-1">
        {/*new div around the shoe image to create a gradient*/}
        <div className="bg-linear-to-br from-[#F637CF] via-[#E3D876] to-[#4DD4C6]">
          <img src={nike1} />
        </div>
      </div>
      <div className="flex-1 space-y-6">
        {/*shoes text */}
        <div className="text-5xl font-black md:text-8xl">Nike Air Max 270</div>
        <div className="font-medium md:text-xl">
          {
            "The Nike Air Max 270 is a lifestyle shoe that's sure to turn heads with its vibrant color gradient"
          }
        </div>
        {/*shoe button and links*/}
        <div className="space-x-10">
          <div className="text-3xl font-extrabold md:text-6xl">$100</div>
          <button className="h-14 bg-black text-white w-44 hover:bg-gray-800 active:bg-gray-700">
            Add to bag
          </button>
          <a
            href="#"
            className="text-lg font-bold underline underline-offset-4"
          >
            View Details
          </a>
        </div>
      </div>
    </div>
  );
}

export default ShoeDetail;
