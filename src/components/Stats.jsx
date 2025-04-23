import React from 'react';
import CountUp from 'react-countup';
import { FaUserMd, FaUsers, FaStar, FaUserNurse } from 'react-icons/fa';

const Stats = () => {
  return (
    <div className="bg-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
          We Provide Best Medical Services
        </h2>
        <p className="text-center text-gray-600 mb-10">
          Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Doctors Card */}
          <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
            <div className="mb-4 text-blue-500 text-4xl">
              <FaUserMd />
            </div>
            <h3 className="text-5xl font-bold text-gray-900 mb-2">
              <CountUp end={199} duration={2} suffix="+" />
            </h3>
            <p className="text-gray-600">Total Doctors</p>
          </div>
          
          {/* Reviews Card */}
          <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
            <div className="mb-4 text-yellow-400 text-4xl">
              <FaStar />
            </div>
            <h3 className="text-5xl font-bold text-gray-900 mb-2">
              <CountUp end={467} duration={2} suffix="+" />
            </h3>
            <p className="text-gray-600">Total Reviews</p>
          </div>
          
          {/* Patients Card */}
          <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
            <div className="mb-4 text-green-500 text-4xl">
              <FaUsers />
            </div>
            <h3 className="text-5xl font-bold text-gray-900 mb-2">
              <CountUp end={1900} duration={2} suffix="+" />
            </h3>
            <p className="text-gray-600">Patients</p>
          </div>
          
          {/* Staff Card */}
          <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
            <div className="mb-4 text-purple-500 text-4xl">
              <FaUserNurse />
            </div>
            <h3 className="text-5xl font-bold text-gray-900 mb-2">
              <CountUp end={300} duration={2} suffix="+" />
            </h3>
            <p className="text-gray-600">Total Staff</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
