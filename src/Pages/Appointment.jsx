import { useLocation } from "react-router-dom";
import { toast } from 'react-toastify';

const Appointment = () => {
  const location = useLocation();
  const doctorId = location.state?.doctorId;

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Appointment Confirmation</h1>
        <p className="text-gray-600 mb-4">
          Your appointment has been successfully booked!
        </p>
        {doctorId && (
          <p className="text-gray-600">
            Doctor ID: {doctorId}
          </p>
        )}
      </div>
    </div>
  );
};

export default Appointment;
