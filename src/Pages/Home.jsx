import { Link, useLoaderData } from "react-router";
import Banner from "../components/Banner";
import CustomHeader from "../components/CustomHeader";
import { useState } from "react";
import Doctors from "../components/Doctors";
import Stats from "../components/Stats";

const Home = () => {
  const doctorsList = useLoaderData();
  const [doctor] = useState(doctorsList);
  
  return (
    <div>
      <div className="bg-[#EFEFEF]">
        <Banner></Banner>
      </div>
      <div className="bg-[#EFEFEF]">
        <CustomHeader
          header={"Our Best Doctors"}
          discribtion={
            "Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust."
          }
        >
          {" "}
        </CustomHeader>
      </div>
      <div className="bg-[#EFEFEF]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5  py-10 w-11/12 mx-auto">
          {doctor.slice(0, 6).map((doctors) => (
            <Doctors doctors={doctors} key={doctors.id}></Doctors>
          ))}
        </div>
        <Link to={"/alldoctors"} className="bg-blue-600 flex items-center justify-center w-36 mx-auto mt-10 text-center text-sm hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-full transition whitespace-nowrap">
          View All Doctors
        </Link>
      </div>
      <Stats />
    </div>
  );
};

export default Home;
