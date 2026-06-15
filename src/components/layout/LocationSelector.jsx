import { useState } from "react";

// Mock data (countries) directly included to maintain feature integrity
const countries = [
  { code: "FI", name: "Finland" },
  { code: "EE", name: "Estonia" },
  { code: "DE", name: "Germany" },
  { code: "PK", name: "Pakistan" },
];

export default function LocationSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [displayLocation, setDisplayLocation] = useState("Select Location");

  const handleContinue = (e) => {
    e.preventDefault();
    if (selectedCountry && streetAddress) {
      const countryObj = countries.find((c) => c.code === selectedCountry);
      setDisplayLocation(`${streetAddress}, ${countryObj?.name}`);
      setIsOpen(false);
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <>
      <div
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 cursor-pointer group text-white/90 hover:text-white transition-colors duration-200"
      >
        <div className="bg-[#052834] p-1 rounded-full w-10 h-10 flex items-center justify-center">
          <svg
            className="w-6 h-6 text-[#00c2e8]"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
            />
          </svg>
        </div>
        <span className="font-semibold text-sm max-w-[150px] truncate text-[#00c2e8] font-amarante">
          {displayLocation}
        </span>
        <svg
          className="w-4 h-4 text-[#00c2e8] group-hover:text-white transition-transform duration-200"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-[#1c1f35] border border-gray-800 text-white w-[90%] max-w-[450px] rounded-2xl p-6 relative shadow-2xl">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h3 className="text-xl font-bold mb-5 text-[#00c2e8]">Delivery Address</h3>
            <form onSubmit={handleContinue} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Select Country
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full bg-[#292E45] border border-gray-700 rounded-xl px-4 py-3 text-white font-medium focus:outline-none focus:border-[#00c2e8] transition-colors appearance-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill='white'><path d='M7 10l5 5 5-5z'/></svg>")`,
                    backgroundPosition: "right 12px center",
                    backgroundRepeat: "no-repeat",
                  }}
                >
                  <option value="" disabled className="bg-[#1c1f35]">
                    Choose a country...
                  </option>
                  {countries.map((country) => (
                    <option key={country.code} value={country.code} className="bg-[#1c1f35]">
                      {country.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Street Name & Number
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Street 4, House 12-A"
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  className="w-full bg-[#292E45] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 font-medium focus:outline-none focus:border-[#00c2e8] transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#00c2e8] hover:bg-[#00a3c4] text-[#161929] font-bold py-3 px-4 rounded-xl transition-colors duration-200 mt-2 shadow-lg shadow-[#00c2e8]/10"
              >
                Continue
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
