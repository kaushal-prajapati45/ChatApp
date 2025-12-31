import React, { useState } from 'react';
import{useMutation, useQueryClient} from "@tanstack/react-query"
import { 
  MessageCircleCode, 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Loader2 
} from "lucide-react";
import { Link } from "react-router-dom"; // Note: 'react-router' se 'react-router-dom' better hai web ke liye
import { signup } from '../lib/api.js';


const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [signupData, setSignupData] = useState({
    fullName: "", // Fixed: name -> fullName match kar diya
    email: "",
    password: ""
  });

  const queryClient = useQueryClient

  const {mutate:signupMutation, isPending, error}= useMutation({
    mutationFn: signup,
    onSuccess:()=> queryClient.invalidateQueries({queryKey:["authUser"]})
  })

  const handleSignup = (e) => {
    e.preventDefault();
    signupMutation(signupData)
    
    // Simulate API call
    
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-8" data-theme="forest">
      <div className="border border-primary/20 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100 rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Left Side - Form */}
        <div className="w-full lg:w-1/2 p-6 sm:p-12 flex flex-col justify-center">
          {/* Logo */}
          <div className="mb-8 flex flex-col items-center lg:items-start">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-3 rounded-lg bg-primary/10">
                <MessageCircleCode className="size-8 text-primary" />
              </div>
              <span className="text-3xl font-bold font-mono tracking-wider">
                Chatiie
              </span>
            </div>
            <p className="text-base-content/60">Create your account to start chatting</p>
          </div>
          {/* Check error if any  */}
          {error &&(<div className='alert alert-error mb-4'>
            <span>{error.response.data.message}</span>
          </div>)}

          <form onSubmit={handleSignup} className="space-y-6">
            
            {/* Full Name Input */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Full Name</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="size-5 text-base-content/40" />
                </div>
                <input 
                  type="text" 
                  placeholder="Ramesh Singh"
                  className="input input-bordered w-full pl-10 focus:input-primary transition-all"
                  value={signupData.fullName}
                  onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Email</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="size-5 text-base-content/40" />
                </div>
                <input 
                  type="email" 
                  placeholder="ramesh@example.com"
                  className="input input-bordered w-full pl-10 focus:input-primary transition-all"
                  value={signupData.email}
                  onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text font-medium">Password</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="size-5 text-base-content/40" />
                </div>
                <input 
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="input input-bordered w-full pl-10 pr-10 focus:input-primary transition-all"
                  value={signupData.password}
                  onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                  required
                  minLength={6}
                />
                {/* Eye Icon Button */}
                <button 
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="size-5 text-base-content/40 hover:text-primary cursor-pointer" />
                  ) : (
                    <Eye className="size-5 text-base-content/40 hover:text-primary cursor-pointer" />
                  )}
                </button>
              </div>
              <label className="label">
                <span className="label-text-alt text-base-content/50">Must be at least 6 characters</span>
              </label>
            </div>

            {/* Terms Checkbox */}
            <div className="form-control">
              <label className="cursor-pointer flex items-start gap-3">
                <input type="checkbox" className="checkbox checkbox-primary checkbox-sm mt-1" required />
                <span className="text-sm opacity-80">
                  I agree to the <span className="text-primary hover:underline cursor-pointer">Terms of Service</span> and <span className="text-primary hover:underline cursor-pointer">Privacy Policy</span>.
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="btn btn-primary w-full text-lg" >
                {isPending ? (<>
                <span className='loading loading-spinner loading-xs'>Loading...</span>
                </>):(<>Create Account</>)}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-sm text-base-content/70">
              Already have an account?{" "}
              <Link to="/login" className="text-primary font-medium hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Right Side - Image & Decorative Content */}
        {/* Hidden on mobile (lg:flex ensures it shows on large screens) */}
        <div className="hidden lg:flex lg:w-1/2 bg-base-200 items-center justify-center p-12 relative overflow-hidden">
           {/* Background Pattern/Gradient */}
           <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 blur-3xl opacity-50" />
           
           <div className="relative z-10 text-center space-y-6 max-w-md">
             {/* Example Placeholder Image using Unsplash source relevant to tech/chat */}
             <img 
               src="login1.png" 
               alt="Collaboration" 
               className="rounded-2xl shadow-2xl border-4 border-base-100 transform rotate-2 hover:rotate-0 transition-transform duration-500"
             />
             
             <div>
               <h3 className="text-2xl font-bold mb-2">Connect with Developers</h3>
               <p className="text-base-content/70">
                 Join the community of coders and share your ideas instantly with Chatiie.
               </p>
             </div>
             
            
             
           </div>
        </div>

      </div>
    </div>
  );
};

export default SignupPage;