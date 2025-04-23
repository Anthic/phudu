import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDoctorDetails = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("/doctors.json");

        if (!response.ok) {
          throw new Error("Failed to fetch doctors data");
        }

        const doctors = await response.json();
        const foundDoctor = doctors.find((d) => d.id === parseInt(id));

        if (!foundDoctor) {
          throw new Error("Doctor not found");
        }

        setDoctor(foundDoctor);
      } catch (err) {
        console.error("Error fetching doctor details:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDoctorDetails();
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="bg-red-100 text-red-700 p-4 rounded-lg">
          <h2 className="text-xl font-bold mb-2">
            Error Loading Doctor Details
          </h2>
          <p>{error}</p>
          <Link
            to="/doctors"
            className="mt-4 inline-block text-blue-500 hover:underline"
          >
            Return to All Doctors
          </Link>
        </div>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="bg-yellow-100 text-yellow-700 p-4 rounded-lg">
          <h2 className="text-xl font-bold mb-2">Doctor Not Found</h2>
          <p>The doctor you're looking for could not be found.</p>
          <Link
            to="/doctors"
            className="mt-4 inline-block text-blue-500 hover:underline"
          >
            Return to All Doctors
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      {/* Doctor's Profile Details Card */}
      <div className="bg-white rounded-lg shadow mb-6 p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Doctor's Profile Details
          </h1>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            {doctor.about ||
              `Dr. ${doctor.name} is a dedicated healthcare professional with extensive experience in ${doctor.specialty}.`}
          </p>
        </div>
      </div>

      {/* Doctor Profile Card */}
      <div className="bg-white rounded-lg shadow mb-6 p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-40 h-48 bg-blue-200 rounded overflow-hidden flex-shrink-0">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col flex-grow">
            <h2 className="text-xl font-bold text-gray-800">{doctor.name}</h2>
            <p className="text-gray-600 mt-1">
              {doctor.education?.split(",")[0] || "MBBS, MD"}
            </p>
            <p className="text-gray-600">
              {doctor.specialty || "General Medicine, DNB"}
            </p>

            <p className="text-gray-500 text-sm mt-4">Working at</p>
            <p className="text-gray-800 font-semibold">
              {doctor.hospital ||
                "TMSS Medical College & Rafatullah Community Hospital, Bogura"}
            </p>

            <div className="flex items-center mt-4 text-gray-600 text-sm">
              <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center mr-2">
                <span className="text-gray-500">&#8470;</span>
              </div>
              <span>Reg No: {doctor.registrationNumber || "BD 12451254"}</span>
            </div>

            <div className="mt-4">
              <p className="font-semibold text-sm mb-2">Availability</p>
              <div className="flex gap-2 mb-4">
                {doctor.availability ? (
                  doctor.availability.split(",").map((day) => (
                    <span
                      key={day.trim()}
                      className="px-3 py-1 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-full text-xs"
                    >
                      {day.trim()}
                    </span>
                  ))
                ) : (
                  <>
                    <span className="px-3 py-1 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-full text-xs">
                      Sunday
                    </span>
                    <span className="px-3 py-1 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-full text-xs">
                      Monday
                    </span>
                    <span className="px-3 py-1 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-full text-xs">
                      Thursday
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="flex gap-2 items-center text-sm">
              <p className="font-semibold">Consultation Fee:</p>
              <p>
                Taka{" "}
                <span className="font-semibold">{doctor.fee || "273"}</span>{" "}
                (incl. Vat) Per consultation
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Book an Appointment Card */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-800 text-center mb-6">
          Book an Appointment
        </h2>

        <div className="flex justify-between items-center mb-4">
          <p className="font-semibold text-sm">Availability</p>
          <span className="px-3 py-1 bg-green-50 text-green-600 border border-green-200 rounded-full text-xs">
            {doctor.availableToday
              ? "Doctor Available Today"
              : "Doctor Not Available Today"}
          </span>
        </div>

        <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-4 mb-6">
          <p className="text-yellow-700 text-sm flex items-center">
            <span className="mr-2">⚠️</span>
            Due to high patient volume, we are currently accepting appointments
            for today only. We appreciate your understanding and cooperation.
          </p>
        </div>

        <button
          onClick={() => {
            // Get current bookings
            const bookings = JSON.parse(
              localStorage.getItem("bookings") || "{}"
            );

            // Check if already booked
            if (bookings[doctor.id]) {
              toast.error(
                `You already have an appointment with ${doctor.name}`
              );
              return;
            }

            // Create new booking
            try {
              const newBookings = {
                ...bookings,
                [doctor.id]: true,
              };
              localStorage.setItem("bookings", JSON.stringify(newBookings));

              // Show success and redirect
              toast.success(`Appointment booked with ${doctor.name}`);
              navigate("/appointment", { state: { doctorId: doctor.id } });
            } catch (error) {
              toast.error("Failed to book appointment. Please try again.",error);
            }
          }}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex justify-center"
        >
          Book Appointment Now
        </button>
      </div>
      <div className="mt-6 text-center">
        <Link 
          to="/my-bookings" 
          className="text-blue-600 hover:underline font-medium"
        >
          View My Bookings
        </Link>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
};

export default DoctorDetails;
