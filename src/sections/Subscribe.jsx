import { Button } from "../components";
import { useState } from "react";

const Subscribe = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple email validation
    if (!email) {
      setError("Please enter your email address");
      return;
    }
    
    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address");
      return;
    }
    
    setError("");
    setIsSubmitted(true);
    setEmail("");
    
    // Reset success message after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <section
      id='contact-us'
      className='relative max-container py-16 overflow-hidden'
    >
      {/* Background Decorative Elements */}
      <div className='absolute -top-20 -right-20 w-96 h-96 bg-coral-red/5 rounded-full blur-3xl'></div>
      <div className='absolute -bottom-20 -left-20 w-96 h-96 bg-orange-300/5 rounded-full blur-3xl'></div>
      
      <div className='relative z-10 flex justify-between items-center max-lg:flex-col gap-10'>
        
        {/* Left Content */}
        <div className='flex-1'>
          <h3 className='text-4xl lg:text-5xl leading-[68px] lg:max-w-md font-palanquin font-bold'>
            Sign Up for
            <span className='text-coral-red block lg:inline'> Updates </span>
            <span className='text-slate-900'>& Newsletter</span>
          </h3>
          
          <p className='mt-4 text-slate-500 font-montserrat text-base leading-7 max-w-md'>
            Get the latest updates on new arrivals, exclusive offers, and
            special promotions delivered straight to your inbox.
          </p>
        </div>

        {/* Right Content - Form */}
        <div className='lg:max-w-[45%] w-full'>
          <form onSubmit={handleSubmit} className='w-full'>
            <div className='flex items-center max-sm:flex-col gap-3 p-2 sm:border sm:border-slate-200 
                          rounded-full bg-white shadow-lg hover:shadow-xl 
                          transition-all duration-300 focus-within:border-coral-red 
                          focus-within:shadow-coral-red/10'>
              
              {/* Input with Icon */}
              <div className='flex-1 flex items-center px-4 w-full max-sm:py-2'>
                <svg 
                  className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <input
                  type='email'
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder='Enter your email address'
                  className='w-full bg-transparent outline-none font-montserrat text-slate-700 
                           placeholder:text-slate-400 text-base'
                  disabled={isSubmitted}
                />
              </div>
              
              {/* Submit Button */}
              <div className='flex max-sm:justify-end items-center max-sm:w-full max-sm:px-2 max-sm:pb-2'>
                <Button 
                  label={isSubmitted ? '✓ Subscribed!' : 'Sign Up'} 
                  fullWidth 
                  className={`${isSubmitted ? 'bg-green-500 hover:bg-green-600' : ''}`}
                  type="submit"
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <p className='mt-2 text-red-500 text-sm font-montserrat animate-slideDown'>
                ⚠️ {error}
              </p>
            )}

            {/* Success Message */}
            {isSubmitted && !error && (
              <p className='mt-2 text-green-500 text-sm font-montserrat animate-slideDown flex items-center gap-2'>
                <span className='text-xl'>✅</span> 
                Thanks for subscribing! Check your inbox.
              </p>
            )}

            {/* Trust Badges */}
            <div className='mt-4 flex items-center gap-4 text-xs text-slate-400 font-montserrat'>
              <span className='flex items-center gap-1'>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                No spam, unsubscribe anytime
              </span>
              <span className='flex items-center gap-1'>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12zm-1-9.5a.5.5 0 011 0v4.5a.5.5 0 01-1 0V6.5z" />
                  <path d="M10 13a1 1 0 100-2 1 1 0 000 2z" />
                </svg>
                100% secure
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Subscribe;