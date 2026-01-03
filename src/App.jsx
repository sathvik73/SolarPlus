import React, { useState, useEffect } from 'react';
import { Sun, FileText, CheckCircle, ArrowRight, Phone, MapPin, Calculator, Download, Printer, ShieldCheck, Zap, Home, Menu, X, IndianRupee, AlertCircle } from 'lucide-react';

const App = () => {
  const [view, setView] = useState('landing'); // landing, form, preview
  const initialFormData = {
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    consumerNumber: '',
    avgBill: '',
    monthlyUnits: '',
    roofArea: '',
    ownershipStatus: 'owned',
    hasPriorSubsidy: 'no',
    discomName: '',
    vendorName: '',
    panelBrand: '',
    inverterBrand: '',
    siteVisitDate: '',
    siteVisitTime: ''
  };

  const [formData, setFormData] = useState(initialFormData);

  const [subsidyDetails, setSubsidyDetails] = useState({
    capacity: '0 kW',
    subsidyAmount: '0',
    category: ''
  });

  // Calculate Subsidy based on PM Surya Ghar logic
  useEffect(() => {
    const units = parseInt(formData.monthlyUnits) || 0;
    let capacity = '';
    let subsidy = '';
    let category = '';

    if (units > 0 && units <= 150) {
      capacity = '1 - 2 kW';
      subsidy = '30,000 - 60,000';
      category = 'Category 1 (0-150 Units)';
    } else if (units > 150 && units <= 300) {
      capacity = '2 - 3 kW';
      subsidy = '60,000 - 78,000';
      category = 'Category 2 (150-300 Units)';
    } else if (units > 300) {
      capacity = 'Above 3 kW';
      subsidy = '78,000'; // Fixed max
      category = 'Category 3 (>300 Units)';
    }

    setSubsidyDetails({ capacity, subsidy, category });
  }, [formData.monthlyUnits]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSubmitApplication = async () => {
    try {
      const response = await fetch('/api/submit-application', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Application Submitted Successfully! We will contact you shortly.");
        setFormData(initialFormData);
        setView('landing');
        window.scrollTo(0, 0);
      } else {
        const error = await response.json();
        alert(`Submission Failed: ${error.message}`);
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Failed to connect to the server. Please ensure the backend is running.");
    }
  };

  const scrollToSection = (id) => {
    setView('landing');
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* Navigation - Hidden on Print */}
      <nav className="print:hidden bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center cursor-pointer" onClick={() => setView('landing')}>
              <div className="bg-yellow-400 p-2 rounded-lg mr-2">
                <Sun className="h-6 w-6 text-white fill-current" />
              </div>
              <div>
                <span className="text-2xl font-bold text-gray-900 tracking-tight">Solar<span className="text-yellow-500">+</span></span>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Authorized Partner</p>
              </div>
            </div>
            <div className="hidden md:flex space-x-8">
              <button onClick={() => { setView('landing'); window.scrollTo(0, 0); }} className="text-gray-600 hover:text-yellow-600 font-medium transition">Home</button>
              <button onClick={() => scrollToSection('benefits')} className="text-gray-600 hover:text-yellow-600 font-medium transition">PM Surya Ghar</button>
              <button onClick={() => { setView('landing'); window.scrollTo(0, 0); }} className="text-gray-600 hover:text-yellow-600 font-medium transition">Commercial</button>
            </div>
            <button
              onClick={() => setView('form')}
              className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2.5 rounded-full font-medium transition shadow-lg transform hover:-translate-y-0.5"
            >
              Check Eligibility
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main>
        {view === 'landing' && (
          <LandingPage onStart={() => setView('form')} />
        )}

        {view === 'form' && (
          <ApplicationForm
            data={formData}
            subsidy={subsidyDetails}
            onChange={handleInputChange}
            onSubmit={() => setView('preview')}
            onBack={() => setView('landing')}
          />
        )}

        {view === 'preview' && (
          <DocumentPreview
            data={formData}
            subsidy={subsidyDetails}
            onEdit={() => setView('form')}
            onPrint={handlePrint}
            onSubmit={handleSubmitApplication}
          />
        )}
      </main>

      {/* Footer - Hidden on Print */}
      <footer className="print:hidden bg-gray-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center mb-6">
                <Sun className="h-8 w-8 text-yellow-400 mr-2" />
                <span className="text-2xl font-bold">Solar+</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Empowering India with renewable energy. We simplify the transition to solar with expert installation and subsidy assistance under PM Surya Ghar Yojana.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6 text-yellow-400">Services</h4>
              <ul className="space-y-3 text-gray-400">
                <li>Residential Rooftop</li>
                <li>Commercial Solar</li>
                <li>Subsidy Guidance</li>
                <li>Maintenance</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6 text-yellow-400">Company</h4>
              <ul className="space-y-3 text-gray-400">
                <li>About Us</li>
                <li>Projects</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6 text-yellow-400">Contact Us</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center"><Phone className="h-4 w-4 mr-3" /> +91 90010 34892</li>
                <li className="flex items-center"><MapPin className="h-4 w-4 mr-3" /> Tech Zone, Bangalore</li>
                <li className="flex items-center"><FileText className="h-4 w-4 mr-3" /> sbkherli6@gmail.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
            &copy; 2024 Solar+ Solutions Pvt Ltd. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

// --- Sub-Components ---

const LandingPage = ({ onStart }) => (
  <div className="animate-fade-in">
    {/* Hero Section */}
    <div className="relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 pt-20 px-4 sm:px-6 lg:px-8">
          <main className="mt-10 mx-auto max-w-7xl sm:mt-12 md:mt-16 lg:mt-20 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <span className="inline-block py-1 px-3 rounded-full bg-yellow-100 text-yellow-800 text-sm font-semibold mb-4">
                PM Surya Ghar: Muft Bijli Yojana
              </span>
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                <span className="block xl:inline">Get up to</span>{' '}
                <span className="block text-yellow-500 xl:inline">₹78,000 Subsidy</span>
              </h1>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Official partner for the PM Surya Ghar scheme. Install rooftop solar and get free electricity. Check your eligibility and subsidy amount instantly.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <button
                    onClick={onStart}
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-yellow-600 hover:bg-yellow-700 md:py-4 md:text-lg transition-all"
                  >
                    Calculate Subsidy & Apply <ArrowRight className="ml-2 h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-yellow-50 h-full flex items-center justify-center">
        <div className="p-8">
          {/* Simple Graphic Representation */}
          <div className="grid grid-cols-2 gap-4 opacity-80">
            <div className="bg-blue-600 h-32 w-32 rounded-lg shadow-xl flex items-center justify-center transform rotate-3"><div className="w-full h-full border-t-4 border-b-4 border-white opacity-30"></div></div>
            <div className="bg-blue-600 h-32 w-32 rounded-lg shadow-xl flex items-center justify-center transform -rotate-3 mt-8"><div className="w-full h-full border-t-4 border-b-4 border-white opacity-30"></div></div>
            <div className="bg-blue-600 h-32 w-32 rounded-lg shadow-xl flex items-center justify-center transform -rotate-2"><div className="w-full h-full border-t-4 border-b-4 border-white opacity-30"></div></div>
            <div className="bg-blue-600 h-32 w-32 rounded-lg shadow-xl flex items-center justify-center transform rotate-2 mt-8"><div className="w-full h-full border-t-4 border-b-4 border-white opacity-30"></div></div>
          </div>
        </div>
      </div>
    </div>

    {/* Features Grid */}
    <div id="benefits" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-yellow-600 font-semibold tracking-wide uppercase">Scheme Benefits</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Sarkari Subsidy Slabs
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { icon: <Zap className="h-8 w-8 text-white" />, title: "0-150 Units", desc: "For 1-2 kW Capacity. Subsidy: ₹30,000 to ₹60,000/-" },
            { icon: <Zap className="h-8 w-8 text-white" />, title: "150-300 Units", desc: "For 2-3 kW Capacity. Subsidy: ₹60,000 to ₹78,000/-" },
            { icon: <Zap className="h-8 w-8 text-white" />, title: "Above 300 Units", desc: "For >3 kW Capacity. Fixed Subsidy: ₹78,000/-" }
          ].map((feature, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg p-8 transition hover:shadow-xl border-t-4 border-yellow-500">
              <div className="bg-gray-900 rounded-full w-14 h-14 flex items-center justify-center mb-6 shadow-md">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const ApplicationForm = ({ data, subsidy, onChange, onSubmit, onBack }) => (
  <div className="bg-gray-50 py-12 animate-fade-in-up">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <button onClick={onBack} className="text-gray-500 hover:text-gray-900 mb-6 flex items-center font-medium">
        <ArrowRight className="h-4 w-4 mr-2 rotate-180" /> Back to Home
      </button>

      <div className="bg-white shadow-xl rounded-2xl overflow-hidden">
        <div className="bg-gray-900 py-6 px-8">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <FileText className="mr-3 h-6 w-6 text-yellow-400" />
            PM Surya Ghar Application
          </h2>
          <p className="text-gray-400 mt-1">Submit details for Subsidy & Grievance Redressal.</p>
        </div>

        <div className="p-8 space-y-8">
          {/* Section 1: Personal Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4 flex items-center">
              <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded mr-2">1</span>
              Beneficiary Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name (as on Bill)</label>
                <input
                  type="text"
                  name="fullName"
                  value={data.fullName}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                  placeholder="e.g. Rajesh Kumar"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={data.phone}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                  placeholder="+91 90010 34892"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={data.email}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                  placeholder="rajesh@example.com"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Property & Eligibility */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4 flex items-center">
              <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded mr-2">2</span>
              Site & Eligibility (Important)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Ownership Status</label>
                <div className="flex space-x-4 mt-1">
                  <label className="flex items-center space-x-2 border p-3 rounded-lg w-full cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="ownershipStatus" value="owned" checked={data.ownershipStatus === 'owned'} onChange={onChange} className="text-yellow-600 focus:ring-yellow-500" />
                    <span>Owned House</span>
                  </label>
                  <label className="flex items-center space-x-2 border p-3 rounded-lg w-full cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="ownershipStatus" value="rented" checked={data.ownershipStatus === 'rented'} onChange={onChange} className="text-yellow-600 focus:ring-yellow-500" />
                    <span>Rented / Leased</span>
                  </label>
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Have you availed any solar subsidy before?</label>
                <div className="flex space-x-4 mt-1">
                  <label className="flex items-center space-x-2 border p-3 rounded-lg w-full cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="hasPriorSubsidy" value="no" checked={data.hasPriorSubsidy === 'no'} onChange={onChange} className="text-yellow-600 focus:ring-yellow-500" />
                    <span>No (Eligible)</span>
                  </label>
                  <label className="flex items-center space-x-2 border p-3 rounded-lg w-full cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="hasPriorSubsidy" value="yes" checked={data.hasPriorSubsidy === 'yes'} onChange={onChange} className="text-yellow-600 focus:ring-yellow-500" />
                    <span>Yes</span>
                  </label>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                <input
                  type="text"
                  name="address"
                  value={data.address}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                  placeholder="House No, Street, Colony"
                />
              </div>
              <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input
                    type="text"
                    name="city"
                    value={data.city}
                    onChange={onChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                  <select
                    name="state"
                    value={data.state}
                    onChange={onChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition bg-white"
                  >
                    <option value="">Select State</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Madhya Pradesh">Madhya Pradesh</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                  <input
                    type="text"
                    name="pincode"
                    value={data.pincode}
                    onChange={onChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Technical & Subsidy Calculation */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4 flex items-center">
              <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded mr-2">3</span>
              Consumption & Subsidy Check
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Electricity Consumer Number</label>
                <input
                  type="text"
                  name="consumerNumber"
                  value={data.consumerNumber}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                  placeholder="Found on Bill"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">DISCOM Name</label>
                <input
                  type="text"
                  name="discomName"
                  value={data.discomName}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                  placeholder="e.g. BESCOM, MSEDCL"
                />
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-1">Monthly Units Consumed</label>
                    <p className="text-xs text-gray-500 mb-2">Check bill for 'Units' (kWh)</p>
                    <input
                      type="number"
                      name="monthlyUnits"
                      value={data.monthlyUnits}
                      onChange={onChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                      placeholder="e.g. 250"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Subsidy Eligibility</label>
                    <div className="text-2xl font-bold text-green-600 mt-2">
                      ₹ {subsidy.subsidyAmount || '0'}
                    </div>
                    <p className="text-xs text-gray-500">{subsidy.category || 'Enter units to calculate'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Third Party Vendor Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4 flex items-center">
              <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded mr-2">4</span>
              Third Party Vendor & Equipment Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Registered Vendor Name</label>
                <input
                  type="text"
                  name="vendorName"
                  value={data.vendorName}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                  placeholder="Name of the solar installation agency"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Proposed Panel Brand/Make</label>
                <input
                  type="text"
                  name="panelBrand"
                  value={data.panelBrand}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                  placeholder="e.g. Tata Power, Adani, Waaree"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Proposed Inverter Brand/Make</label>
                <input
                  type="text"
                  name="inverterBrand"
                  value={data.inverterBrand}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                  placeholder="e.g. Growatt, Solis, Enphase"
                />
              </div>
            </div>
          </div>

          {/* Section 5: Site Visit Preference */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4 flex items-center">
              <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded mr-2">5</span>
              Book a Site Visit
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                <input
                  type="date"
                  name="siteVisitDate"
                  value={data.siteVisitDate}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Time</label>
                <input
                  type="time"
                  name="siteVisitTime"
                  value={data.siteVisitTime}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                />
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button
              onClick={onSubmit}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold text-lg py-4 rounded-xl shadow-lg transform hover:-translate-y-0.5 transition-all flex justify-center items-center"
            >
              Generate Official Application <CheckCircle className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const DocumentPreview = ({ data, subsidy, onEdit, onPrint, onSubmit }) => (
  <div className="bg-gray-200 min-h-screen py-12">
    {/* Controls - Hidden on print */}
    <div className="print:hidden max-w-4xl mx-auto px-4 mb-6 flex justify-between items-center">
      <button onClick={onEdit} className="text-gray-700 hover:text-gray-900 font-medium flex items-center bg-white px-4 py-2 rounded-lg shadow-sm">
        <ArrowRight className="h-4 w-4 mr-2 rotate-180" /> Edit Details
      </button>
      <div className="flex space-x-4">
        <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg text-sm flex items-center">
          <CheckCircle className="w-4 h-4 mr-2" /> Ready for Submission
        </div>
        <button
          onClick={onSubmit}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-bold shadow-lg flex items-center transition mr-4"
        >
          <CheckCircle className="mr-2 h-5 w-5" /> Submit Application
        </button>
        <button
          onClick={onPrint}
          className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 rounded-lg font-bold shadow-lg flex items-center transition"
        >
          <Download className="mr-2 h-5 w-5" /> Download / Print PDF
        </button>
      </div>
    </div>

    {/* The Paper Document */}
    <div className="max-w-[210mm] mx-auto bg-white shadow-2xl p-[15mm] print:shadow-none print:p-0 print:max-w-full print:mx-0">

      {/* Header */}
      <div className="border-b-2 border-gray-800 pb-6 mb-8 flex justify-between items-start">
        <div className="flex items-center">
          <div className="border-4 border-gray-900 p-2 mr-4">
            <Sun className="h-10 w-10 text-gray-900" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 uppercase tracking-wider">PM SURYA GHAR: MUFT BIJLI YOJANA</h1>
            <p className="text-sm text-gray-600 font-bold mt-1">Application for Rooftop Solar Subsidy / Grievance Redressal</p>
            <p className="text-xs text-gray-500">Ministry of New and Renewable Energy (MNRE)</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Application Date</div>
          <div className="font-mono font-bold text-lg">{new Date().toLocaleDateString()}</div>
          <div className="text-sm text-gray-500 mt-2">Ref ID</div>
          <div className="font-mono font-bold text-lg">PMSG-{Math.floor(Math.random() * 1000000)}</div>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-6 font-serif text-gray-800 text-sm">

        {/* Section 1 */}
        <div className="bg-gray-50 border border-gray-200 p-4 rounded-sm">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-600 mb-4 border-b border-gray-300 pb-1">1. Beneficiary Information</h2>
          <div className="grid grid-cols-2 gap-y-4 gap-x-8">
            <div>
              <span className="block text-xs text-gray-500 uppercase">Full Name</span>
              <span className="block font-bold">{data.fullName || "N/A"}</span>
            </div>
            <div>
              <span className="block text-xs text-gray-500 uppercase">Ownership Status</span>
              <span className="block font-bold uppercase">{data.ownershipStatus} House</span>
            </div>
            <div>
              <span className="block text-xs text-gray-500 uppercase">Mobile Number</span>
              <span className="block font-bold">{data.phone || "N/A"}</span>
            </div>
            <div>
              <span className="block text-xs text-gray-500 uppercase">Prior Subsidy Availed?</span>
              <span className="block font-bold uppercase">{data.hasPriorSubsidy}</span>
            </div>
            <div className="col-span-2">
              <span className="block text-xs text-gray-500 uppercase">Installation Address</span>
              <span className="block font-bold">{data.address}, {data.city}, {data.state} - {data.pincode}</span>
            </div>
          </div>
        </div>

        {/* Section 2 */}
        <div className="bg-gray-50 border border-gray-200 p-4 rounded-sm">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-600 mb-4 border-b border-gray-300 pb-1">2. Technical & Subsidy Eligibility</h2>
          <div className="grid grid-cols-2 gap-y-4 gap-x-8">
            <div>
              <span className="block text-xs text-gray-500 uppercase">Consumer Number (CA No)</span>
              <span className="block font-mono font-bold">{data.consumerNumber || "N/A"}</span>
            </div>
            <div>
              <span className="block text-xs text-gray-500 uppercase">DISCOM / Provider</span>
              <span className="block font-bold">{data.discomName || "N/A"}</span>
            </div>
            <div>
              <span className="block text-xs text-gray-500 uppercase">Avg. Monthly Units</span>
              <span className="block font-bold">{data.monthlyUnits || "0"} Units</span>
            </div>
            <div>
              <span className="block text-xs text-gray-500 uppercase">Proposed Plant Capacity</span>
              <span className="block font-bold">{subsidy.capacity}</span>
            </div>
            <div className="col-span-2 mt-2 bg-yellow-50 p-2 border border-yellow-200">
              <span className="block text-xs text-gray-600 uppercase text-center mb-1">Estimated Government Subsidy Amount</span>
              <span className="block font-bold text-xl text-center text-gray-900">₹ {subsidy.subsidyAmount || '0'}</span>
            </div>
          </div>
        </div>

        {/* Section 3: Third Party Vendor */}
        <div className="bg-gray-50 border border-gray-200 p-4 rounded-sm">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-600 mb-4 border-b border-gray-300 pb-1">3. Third Party Equipment Details</h2>
          <div className="grid grid-cols-2 gap-y-4 gap-x-8">
            <div className="col-span-2">
              <span className="block text-xs text-gray-500 uppercase">Authorized Vendor Name</span>
              <span className="block font-bold">{data.vendorName || "Not Selected"}</span>
            </div>
            <div>
              <span className="block text-xs text-gray-500 uppercase">PV Module Make</span>
              <span className="block font-bold">{data.panelBrand || "Standard"}</span>
            </div>
            <div>
              <span className="block text-xs text-gray-500 uppercase">Inverter Make</span>
              <span className="block font-bold">{data.inverterBrand || "Standard"}</span>
            </div>
          </div>
        </div>

        {/* Section 4: Site Visit */}
        <div className="bg-gray-50 border border-gray-200 p-4 rounded-sm">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-600 mb-4 border-b border-gray-300 pb-1">4. Site Visit Details</h2>
          <div className="grid grid-cols-2 gap-y-4 gap-x-8">
            <div>
              <span className="block text-xs text-gray-500 uppercase">Preferred Date</span>
              <span className="block font-bold">{data.siteVisitDate || "Not Selected"}</span>
            </div>
            <div>
              <span className="block text-xs text-gray-500 uppercase">Preferred Time</span>
              <span className="block font-bold">{data.siteVisitTime || "Not Selected"}</span>
            </div>
          </div>
        </div>

        {/* Section 5: Checklist */}
        <div className="bg-white border border-gray-300 p-4 rounded-sm">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-600 mb-3">5. Required Documents Checklist</h2>
          <p className="text-xs text-gray-500 mb-3 italic">Please attach the following documents with this application form:</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center"><div className="w-4 h-4 border border-gray-400 mr-2"></div> Proof of Identity (Aadhar/PAN)</div>
            <div className="flex items-center"><div className="w-4 h-4 border border-gray-400 mr-2"></div> Electricity Bill (Latest 3 Months)</div>
            <div className="flex items-center"><div className="w-4 h-4 border border-gray-400 mr-2"></div> Proof of Address</div>
            <div className="flex items-center"><div className="w-4 h-4 border border-gray-400 mr-2"></div> Roof Ownership Certificate</div>
            <div className="flex items-center"><div className="w-4 h-4 border border-gray-400 mr-2"></div> Cancelled Cheque (For Subsidy)</div>
            <div className="flex items-center"><div className="w-4 h-4 border border-gray-400 mr-2"></div> Passport Size Photo</div>
          </div>
        </div>

        {/* Declaration */}
        <div className="pt-4 mt-6 border-t-2 border-dashed border-gray-300">
          <p className="text-xs text-gray-600 text-justify mb-8 leading-relaxed">
            <strong>Declaration:</strong> I hereby declare that the details furnished above are true and correct. I confirm that I am an Indian citizen, own the house mentioned above, and have not availed any previous subsidy for rooftop solar. I request the DISCOM to conduct a feasibility study for the PM Surya Ghar Yojana.
          </p>

          <div className="flex justify-between items-end mt-12 px-8">
            <div className="text-center">
              <div className="border-t border-gray-400 w-40 mb-2"></div>
              <span className="text-xs font-bold text-gray-500">Vendor Signature</span>
            </div>
            <div className="text-center">
              <div className="border-t border-gray-400 w-40 mb-2"></div>
              <span className="text-xs font-bold text-gray-500">Applicant Signature</span>
            </div>
          </div>
        </div>

      </div>

      {/* Footer of the page */}
      <div className="mt-8 text-center text-[10px] text-gray-400 border-t pt-2">
        <p>This document is computer generated for the purpose of PM Surya Ghar Application and Grievance Redressal reference.</p>
        <p>Solar+ Solutions Pvt Ltd | Authorized Partner | ISO 9001:2015 Certified</p>
      </div>

    </div>
  </div>
);

export default App;