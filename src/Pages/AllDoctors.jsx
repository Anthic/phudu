import { useEffect, useState } from "react";
import { useLoaderData, useNavigate } from "react-router";
import DoctorsCard from "../components/DoctorsCard";

const AllDoctors = () => {
  const alldoctors = useLoaderData();
  
  const [isloader, setLoader] = useState(true);
  const navigate = useNavigate()
  useEffect(() => {
    if (isloader) {
      setLoader(false);
    }
  }, [alldoctors, isloader]);
  const handleNavigate = (id) => {
    navigate(`/doctor/${id}`);
  }
  if (isloader) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  return <div>
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-center mb-8">Our Doctors</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {alldoctors.map((doctor) => (
          <DoctorsCard key={doctor.id} doctor={doctor}
          onViewDetails={handleNavigate} ></DoctorsCard>
        ))}
      </div>
    </div>
  </div>;
};

export default AllDoctors;
