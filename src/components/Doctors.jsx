const Doctors = ({ doctors }) => {
  const { name, image, experience, registrationNumber, specialty } = doctors;
  return (
    <div
      className="bg-white 
       rounded-xl overflow-hidden  border border-gray-100 hover:shadow-lg transition h-full flex flex-col"
    >
      <div className="bg-cyan-500 h-full w-full">
        <img src={image} alt={name} className="w-full h-96 object-cover" />
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex gap-2 mb-3">
          <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
            Available
          </span>
          <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
            {experience} Experience
          </span>
        </div>

        <h3 className="font-bold text-xl text-gray-900 mb-1">{name}</h3>
        <p className="text-gray-500 mb-3">{specialty}</p>

        <div className="flex items-center text-gray-500 mb-4 mt-auto">
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            ></path>
          </svg>
          <span>Reg No: {registrationNumber}</span>
        </div>

        <button className="w-full border border-blue-500 text-blue-500 font-medium py-3 px-4 rounded-full hover:bg-blue-50 transition">
          View Details
        </button>
      </div>
    </div>
  );
};

export default Doctors;
