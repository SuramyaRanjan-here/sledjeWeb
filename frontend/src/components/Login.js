import React, { useState, useEffect } from 'react';
import { User, Building2, Users, Mail, Lock, Phone, MapPin, FileText, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import API from '../api'; 
import { useAuth } from './AuthContext';

export default function Login() {
  const [activeTab, setActiveTab] = useState('login');
  const [userType, setUserType] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [location, setLocation] = useState("");
  const [showAuthForms, setShowAuthForms] = useState(false);

  const navigate = useNavigate();
  const { login: authLogin } = useAuth();

  const flipVariants = {
    initial: {
      opacity: 0,
      y: 40,
    },
    enter: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.7,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  const handleGoBack = () => {
    setUserType(null);
    setShowAuthForms(false);
    setActiveTab('login'); 
    setMessage({ type: '', text: '' }); 
  };

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = `${position.coords.latitude},${position.coords.longitude}`;
          setLocation(coords);
        },
        (error) => {
          console.error("Error fetching location:", error);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser");
    }
  }, []);

  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const [registerData, setRegisterData] = useState({
    businessName: '',
    CompanyName: '',
    ownerName: '',
    email: '',
    password: '',
    phone: '',
    gstNumber: '',
    businessType: '',
    pincode: '',
    location: ''
  });

  const userTypes = [
    { id: 'retailers', label: 'Retailers', icon: Building2, description: 'Sign in as a Retailer to manage your store.' },
    { id: 'distributors', label: 'Distributors', icon: Users, description: 'Join as a Distributor to expand your network.' },
    { id: 'partners', label: 'Partners', icon: User, description: 'Partner with us to grow your business.' }
  ];

  const businessTypes = [
    'Retail Store', 'Wholesale', 'E-commerce', 'Manufacturing',
    'Distribution', 'Service Provider', 'Other'
  ];

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const endpoint = userType === 'retailers' ? '/retailers/login' : '/distributors/login';
      const response = await API.post(endpoint, {
        email: loginData.email,
        password: loginData.password
      });
      
      setMessage({ type: 'success', text: 'Login successful' });
      
      if (authLogin) {
        authLogin({ user: response.data });
      }
      
      navigate(userType === 'retailers' ? '/layout/shop' : '/layout/orders');
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Invalid credentials';
      setMessage({ type: 'error', text: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      let endpoint, payload;
      
      if (userType === 'retailers') {
        endpoint = '/retailers/register';
        payload = {
          businessName: registerData.businessName,
          ownerName: registerData.ownerName,
          email: registerData.email,
          password: registerData.password,
          phone: registerData.phone,
          gstNumber: registerData.gstNumber,
          businessType: registerData.businessType,
          pincode: registerData.pincode,
          location: location || registerData.location,
        };
      } else {
        endpoint = '/distributors/register';
        payload = {
          CompanyName: registerData.CompanyName,
          ownerName: registerData.ownerName,
          email: registerData.email,
          password: registerData.password,
          phone: registerData.phone,
          gstNumber: registerData.gstNumber,
          businessType: registerData.businessType,
          pincode: registerData.pincode,
          location: location || registerData.location,
        };
      }

      await API.post(endpoint, payload);
      setMessage({ type: 'success', text: 'Account created successfully!' });

      setRegisterData({
        businessName: '',
        CompanyName: '',
        ownerName: '',
        email: '',
        password: '',
        phone: '',
        gstNumber: '',
        businessType: '',
        pincode: '',
        location: ''
      });

      setTimeout(() => {
        setActiveTab('login');
        setMessage({ type: '', text: '' });
      }, 1500);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Registration failed';
      setMessage({ type: 'error', text: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (form, field, value) => {
    if (form === 'login') {
      setLoginData(prev => ({ ...prev, [field]: value }));
    } else {
      setRegisterData(prev => ({ ...prev, [field]: value }));
    }
  };

  const isLoginFormValid = () => {
    return loginData.email.trim() !== '' && loginData.password.trim() !== '';
  };

  const isRegisterFormValid = () => {
    const requiredFields = ['ownerName', 'email', 'password', 'phone'];
    const businessNameField = userType === 'retailers' ? 'businessName' : 'CompanyName';
    requiredFields.push(businessNameField);

    return requiredFields.every(field => registerData[field].trim() !== '');
  };

  const handleUserTypeSelection = (id) => {
    setUserType(id);
    setShowAuthForms(true);
  };

  const selectedUserTypeLabel = userTypes.find(type => type.id === userType)?.label;

  return (
    <motion.div
      className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4"
      initial="initial"
      animate="enter"
      exit="exit"
      variants={flipVariants}
    >
      <div className="w-full max-w-5xl bg-gray-800 rounded-3xl shadow-2xl border border-gray-700 overflow-hidden flex flex-col md:flex-row min-h-[80vh]">
        
        {/* Selection Screen / Left Side Dashboard Form */}
        <div className="flex-1 p-8 flex flex-col justify-center relative border-b md:border-b-0 md:border-r border-gray-700">
          {!showAuthForms ? (
            <div className="space-y-6">
              <div className="text-center md:text-left mb-8">
                <h1 className="text-4xl font-bold tracking-tight mb-2">Business Portal</h1>
                <p className="text-gray-400">Select your account type to continue</p>
              </div>
              <div className="grid gap-4">
                {userTypes.map((type) => {
                  const IconComponent = type.icon;
                  return (
                    <button
                      key={type.id}
                      onClick={() => handleUserTypeSelection(type.id)}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-gray-700/50 border border-gray-600 hover:bg-gray-700 hover:border-blue-500 transition-all text-left group"
                    >
                      <div className="p-3 rounded-xl bg-gray-600 group-hover:bg-blue-600/20 group-hover:text-blue-400 transition-colors">
                        <IconComponent className="w-6 h-6 text-gray-300 group-hover:text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{type.label}</h3>
                        <p className="text-sm text-gray-400">{type.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <button
                onClick={handleGoBack}
                className="absolute top-6 left-6 text-gray-400 hover:text-white flex items-center gap-2 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" /> Back
              </button>

              <div className="text-center pt-8">
                <h2 className="text-3xl font-bold tracking-tight text-white">Business Portal</h2>
                <p className="text-blue-400 font-medium mt-1">Managing via: {selectedUserTypeLabel}</p>
              </div>

              {/* Tabs selector */}
              <div className="flex bg-gray-700 rounded-full p-1 max-w-xs mx-auto">
                <button
                  onClick={() => { setActiveTab('login'); setMessage({ type: '', text: '' }); }}
                  className={`flex-1 py-2 text-sm font-medium rounded-full transition-all ${activeTab === 'login' ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => { setActiveTab('register'); setMessage({ type: '', text: '' }); }}
                  className={`flex-1 py-2 text-sm font-medium rounded-full transition-all ${activeTab === 'register' ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
                >
                  Register
                </button>
              </div>

              {message.text && (
                <div className={`p-4 rounded-xl text-center text-sm font-medium border ${message.type === 'success' ? 'bg-green-950/50 border-green-500/50 text-green-400' : 'bg-red-950/50 border-red-500/50 text-red-400'}`}>
                  {message.text}
                </div>
              )}

              {/* Action Forms */}
              {activeTab === 'login' ? (
                <form onSubmit={handleLogin} className="space-y-4 max-w-md mx-auto w-full">
                  <div className="relative">
                    <Mail className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={loginData.email}
                      onChange={(e) => handleInputChange('login', 'email', e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-700/50 border border-gray-600 rounded-xl focus:outline-none focus:border-blue-500 text-white placeholder-gray-400 transition-colors"
                      placeholder="Email address"
                      required
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginData.password}
                      onChange={(e) => handleInputChange('login', 'password', e.target.value)}
                      className="w-full pl-12 pr-12 py-3.5 bg-gray-700/50 border border-gray-600 rounded-xl focus:outline-none focus:border-blue-500 text-white placeholder-gray-400 transition-colors"
                      placeholder="Password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-4 text-gray-400 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  <button
                    type="submit"
                    disabled={loading || !isLoginFormValid()}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3.5 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-600/20"
                  >
                    {loading ? 'Signing in...' : 'Sign In'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRegister} className="space-y-4 max-w-md mx-auto w-full overflow-y-auto max-h-[45vh] pr-1">
                  <div className="relative">
                    <Building2 className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={userType === 'retailers' ? registerData.businessName : registerData.CompanyName}
                      onChange={(e) => handleInputChange('register', userType === 'retailers' ? 'businessName' : 'CompanyName', e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-700/50 border border-gray-600 rounded-xl focus:outline-none focus:border-blue-500 text-white placeholder-gray-400 transition-colors"
                      placeholder={`${userType === 'retailers' ? 'Business' : 'Company'} Name`}
                      required
                    />
                  </div>
                  <div className="relative">
                    <User className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={registerData.ownerName}
                      onChange={(e) => handleInputChange('register', 'ownerName', e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-700/50 border border-gray-600 rounded-xl focus:outline-none focus:border-blue-500 text-white placeholder-gray-400 transition-colors"
                      placeholder="Owner Name"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <Mail className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        value={registerData.email}
                        onChange={(e) => handleInputChange('register', 'email', e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-gray-700/50 border border-gray-600 rounded-xl focus:outline-none focus:border-blue-500 text-white placeholder-gray-400 text-sm transition-colors"
                        placeholder="Email"
                        required
                      />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        value={registerData.phone}
                        onChange={(e) => handleInputChange('register', 'phone', e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-gray-700/50 border border-gray-600 rounded-xl focus:outline-none focus:border-blue-500 text-white placeholder-gray-400 text-sm transition-colors"
                        placeholder="Phone"
                        required
                      />
                    </div>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={registerData.password}
                      onChange={(e) => handleInputChange('register', 'password', e.target.value)}
                      className="w-full pl-12 pr-12 py-3.5 bg-gray-700/50 border border-gray-600 rounded-xl focus:outline-none focus:border-blue-500 text-white placeholder-gray-400 transition-colors"
                      placeholder="Password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-4 text-gray-400 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <FileText className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={registerData.gstNumber}
                        onChange={(e) => handleInputChange('register', 'gstNumber', e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-gray-700/50 border border-gray-600 rounded-xl focus:outline-none focus:border-blue-500 text-white placeholder-gray-400 text-sm transition-colors"
                        placeholder="GST Number"
                      />
                    </div>
                    <select
                      value={registerData.businessType}
                      onChange={(e) => handleInputChange('register', 'businessType', e.target.value)}
                      className="w-full px-4 py-3.5 bg-gray-700/50 border border-gray-600 rounded-xl focus:outline-none focus:border-blue-500 text-gray-300 text-sm transition-colors"
                    >
                      <option value="" className="bg-gray-800">Type</option>
                      {businessTypes.map((type) => (
                        <option key={type} value={type} className="bg-gray-800">{type}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <MapPin className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={registerData.pincode}
                        onChange={(e) => handleInputChange('register', 'pincode', e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-gray-700/50 border border-gray-600 rounded-xl focus:outline-none focus:border-blue-500 text-white placeholder-gray-400 text-sm transition-colors"
                        placeholder="Pincode"
                      />
                    </div>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={registerData.location || location}
                        onChange={(e) => handleInputChange('register', 'location', e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-gray-700/50 border border-gray-600 rounded-xl focus:outline-none focus:border-blue-500 text-white placeholder-gray-400 text-sm transition-colors"
                        placeholder="Coordinates"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={loading || !isRegisterFormValid()}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3.5 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-600/20"
                  >
                    {loading ? 'Creating account...' : 'Create Account'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Right Info Panel */}
        <div className="flex-1 bg-gradient-to-br from-blue-600 to-indigo-700 p-12 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md border border-white/10">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Welcome to Sledje</h2>
          <p className="text-blue-100 max-w-sm leading-relaxed">
            Connect with verified retailers and distributors instantly. Accelerate network distribution and take operations live on the cloud.
          </p>
        </div>

      </div>
    </motion.div>
  );
}