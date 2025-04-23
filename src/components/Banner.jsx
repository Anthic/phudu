import imgone from "../assets/banner-img-1.png";
import imgtwo from "../assets/banner-img-1.png";
const Banner = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 ">
      <div
        className="max-w-6xl w-full border-3 border-white rounded-3xl p-8"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgb(255, 255, 255) 100%)",
        }}
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Dependable Care, Backed by Trusted Professionals.
          </h1>
          <p className="text-gray-600 max-w-3xl mx-auto mb-8">
            Our platform connects you with verified, experienced doctors across
            various specialties — all at your convenience. Whether it's a
            routine checkup or urgent consultation, book appointments in minutes
            and receive quality care you can trust.
          </p>
        </div>

        <div className="flex items-center justify-center mb-8">
          <div className="flex w-full max-w-lg gap-2">
            <input
              type="text"
              placeholder="Search any doctor..."
              className="flex-1 py-3 px-5 rounded-full border border-gray-200 shadow-sm text-gray-500 focus:outline-none"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-full transition whitespace-nowrap">
              Search Now
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-center mt-6">
          <div className="w-full md:w-1/2">
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-md">
              <img
                src={imgone}
                alt="Medical professionals in a clinic"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-md">
              <img
                src={imgtwo}
                alt="Doctors providing consultation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
