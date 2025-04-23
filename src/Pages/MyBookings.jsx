import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Load doctors data
    const fetchDoctors = async () => {
      try {
        const response = await fetch("/doctors.json");
        const data = await response.json();
        setDoctors(data);
      } catch (error) {
        console.error("Error loading doctors:", error);
      }
    };

    // Load bookings from localStorage
    const storedBookings = JSON.parse(localStorage.getItem("bookings") || "{}");
    const bookingIds = Object.keys(storedBookings).filter(id => storedBookings[id]);
    
    fetchDoctors();
    setBookings(bookingIds);
    setIsLoading(false);
  }, []);

  const handleCancel = (doctorId) => {
    const updatedBookings = { ...JSON.parse(localStorage.getItem("bookings") || "{}") };
    delete updatedBookings[doctorId];
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
    setBookings(Object.keys(updatedBookings).filter(id => updatedBookings[id]));
    toast.success("Appointment cancelled successfully");
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center justify-center">
        <div className="bg-white rounded-lg shadow p-8 max-w-md text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Appointments Found</h2>
          <p className="text-gray-600 mb-6">You haven't booked any appointments yet.</p>
          <Link 
            to="/" 
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Browse Doctors
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">My Appointments</h1>
        
        <div className="space-y-4">
          {bookings.map(doctorId => {
            const doctor = doctors.find(d => d.id === parseInt(doctorId));
            if (!doctor) return null;
            
            return (
              <div key={doctorId} className="bg-white rounded-lg shadow p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-32 h-32 bg-blue-200 rounded overflow-hidden flex-shrink-0">
                    <img 
                      src={doctor.image} 
                      alt={doctor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-grow">
                    <h2 className="text-xl font-bold text-gray-800">{doctor.name}</h2>
                    <p className="text-gray-600 mt-1">{doctor.education}</p>
                    <p className="text-gray-600">{doctor.specialty}</p>
                    
                    <div className="mt-4">
                      <p className="font-semibold">Consultation Fee:</p>
                      <p>Taka {doctor.fee} (incl. Vat)</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <button
                      onClick={() => handleCancel(doctorId)}
                      className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-200 transition-colors"
                    >
                      Cancel Appointment
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MyBookings;
