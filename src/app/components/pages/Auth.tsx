import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { motion } from 'motion/react';

interface AuthProps {
  onLogin: (userData: any) => void;
}

export function Auth({ onLogin }: AuthProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    countryCode: '+91',
    dob: '',
    gender: '',
    riskAppetite: '',
    goal: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleSubmit = () => {
    onLogin({
      name: formData.name || 'Srushti',
      email: formData.email,
      ...formData,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-gradient-to-br from-[#121216] to-[#1a1a1e] rounded-2xl border border-[rgba(212,175,55,0.3)] p-8 shadow-2xl">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#f4d03f] flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-[#0B0B0E]">F</span>
            </div>
            <h1 className="text-white mb-2">
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="text-gray-400">
              {isSignUp ? 'Join FinVise today' : 'Sign in to continue'}
            </p>
          </div>

          {!isSignUp ? (
            /* Login Form */
            <div className="space-y-4">
              <div>
                <Label htmlFor="email" className="text-gray-300">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="bg-[#0B0B0E] border-[rgba(212,175,55,0.2)] text-white"
                />
              </div>
              <div>
                <Label htmlFor="password" className="text-gray-300">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className="bg-[#0B0B0E] border-[rgba(212,175,55,0.2)] text-white"
                />
              </div>
              <Button
                onClick={handleSubmit}
                className="w-full bg-[#D4AF37] text-[#0B0B0E] hover:bg-[#c9a233]"
              >
                Login
              </Button>
              <div className="text-center pt-4 border-t border-[rgba(212,175,55,0.1)]">
                <button
                  onClick={() => setIsSignUp(true)}
                  className="text-[#D4AF37] hover:underline"
                >
                  Create Account
                </button>
              </div>
            </div>
          ) : (
            /* Sign Up Form */
            <div>
              {/* Step Indicator */}
              <div className="flex items-center justify-center gap-2 mb-6">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`h-2 rounded-full transition-all ${
                      s === step ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-gray-600'
                    }`}
                  />
                ))}
              </div>

              {/* Step 1: Identity */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <Label htmlFor="name" className="text-gray-300">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="bg-[#0B0B0E] border-[rgba(212,175,55,0.2)] text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="signup-email" className="text-gray-300">Email</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="bg-[#0B0B0E] border-[rgba(212,175,55,0.2)] text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="signup-password" className="text-gray-300">Password</Label>
                    <Input
                      id="signup-password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className="bg-[#0B0B0E] border-[rgba(212,175,55,0.2)] text-white"
                    />
                  </div>
                </motion.div>
              )}

              {/* Step 2: Personal Details */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <Label className="text-gray-300">Phone Number</Label>
                    <div className="flex gap-2">
                      <Select value={formData.countryCode} onValueChange={(val) => handleInputChange('countryCode', val)}>
                        <SelectTrigger className="w-24 bg-[#0B0B0E] border-[rgba(212,175,55,0.2)] text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="+91">🇮🇳 +91</SelectItem>
                          <SelectItem value="+1">🇺🇸 +1</SelectItem>
                          <SelectItem value="+44">🇬🇧 +44</SelectItem>
                          <SelectItem value="+86">🇨🇳 +86</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        placeholder="Phone number"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="flex-1 bg-[#0B0B0E] border-[rgba(212,175,55,0.2)] text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="dob" className="text-gray-300">Date of Birth</Label>
                    <Input
                      id="dob"
                      type="date"
                      value={formData.dob}
                      onChange={(e) => handleInputChange('dob', e.target.value)}
                      className="bg-[#0B0B0E] border-[rgba(212,175,55,0.2)] text-white"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-300">Gender (Optional)</Label>
                    <Select value={formData.gender} onValueChange={(val) => handleInputChange('gender', val)}>
                      <SelectTrigger className="bg-[#0B0B0E] border-[rgba(212,175,55,0.2)] text-white">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Financial Setup */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <Label className="text-gray-300">Risk Appetite</Label>
                    <div className="flex gap-2 mt-2">
                      {['Low', 'Medium', 'High'].map((risk) => (
                        <button
                          key={risk}
                          onClick={() => handleInputChange('riskAppetite', risk)}
                          className={`flex-1 py-2 px-4 rounded-lg border transition-all ${
                            formData.riskAppetite === risk
                              ? 'bg-[#D4AF37] text-[#0B0B0E] border-[#D4AF37]'
                              : 'bg-[#0B0B0E] text-white border-[rgba(212,175,55,0.2)] hover:border-[#D4AF37]'
                          }`}
                        >
                          {risk}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label className="text-gray-300">Primary Goal</Label>
                    <Select value={formData.goal} onValueChange={(val) => handleInputChange('goal', val)}>
                      <SelectTrigger className="bg-[#0B0B0E] border-[rgba(212,175,55,0.2)] text-white">
                        <SelectValue placeholder="Select your goal" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="wealth">Wealth Creation</SelectItem>
                        <SelectItem value="retirement">Retirement Planning</SelectItem>
                        <SelectItem value="emergency">Emergency Fund</SelectItem>
                        <SelectItem value="education">Education</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </motion.div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-3 mt-6">
                {step > 1 && (
                  <Button
                    onClick={() => setStep(step - 1)}
                    variant="outline"
                    className="flex-1 border-[#D4AF37] text-[#D4AF37]"
                  >
                    Back
                  </Button>
                )}
                <Button
                  onClick={step === 3 ? handleSubmit : handleNext}
                  className="flex-1 bg-[#D4AF37] text-[#0B0B0E] hover:bg-[#c9a233]"
                >
                  {step === 3 ? 'Enter FinVise' : 'Next'}
                </Button>
              </div>

              <div className="text-center pt-4 border-t border-[rgba(212,175,55,0.1)] mt-6">
                <button
                  onClick={() => {
                    setIsSignUp(false);
                    setStep(1);
                  }}
                  className="text-[#D4AF37] hover:underline"
                >
                  Already have an account? Login
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
