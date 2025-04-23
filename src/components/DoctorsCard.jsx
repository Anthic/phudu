import { FaRegistered } from "react-icons/fa6";
const DoctorsCard = ({ doctor, onViewDetails }) => {

  const {
    id,
    name,
    image,
    experience,
    registrationNumber,
    specialty,
    availability,
  } = doctor;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="relative bg-cyan-500">
        <img src={image} alt={name} className="w-full h-64 object-cover" />
      </div>

      <div className="p-4">
        <div className="flex gap-2 mb-2">
          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
            {availability || "Available"}
          </span>
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            {experience || "5+ Years Experience"}
          </span>
        </div>

        <h3 className="text-xl font-bold">
          {name || "Dr. Cameron Williamson"}
        </h3>
        <p className="text-gray-600 text-sm mb-2">
          {specialty || "MBBS, MD - General Medicine, DNB"}
        </p>

        <div className="flex items-center mb-4">
        <FaRegistered  className="h-4 w-4 text-gray-500 mr-1" />
          <span className="text-gray-500 text-sm">
            Reg No: {registrationNumber || "BD 12451254"}
          </span>
        </div>

        <button className="w-full text-blue-500 border border-blue-500 rounded-md py-2 font-medium hover:bg-blue-50 transition-colors"
        onClick={() => onViewDetails(id || registrationNumber)}>
          View Details
        </button>
      </div>
    </div>
  );
};

export default DoctorsCard;
