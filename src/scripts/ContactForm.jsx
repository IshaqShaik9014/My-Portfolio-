import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data) => {
    try {
      const response = await fetch("https://formsubmit.co/ajax/shaikishaq401@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            ...data,
            _subject: "New Portfolio Message from " + data.name
        })
      });
      if (response.ok) {
        setIsSuccess(true);
        reset();
        setTimeout(() => setIsSuccess(false), 5000);
      }
    } catch (error) {
      console.error('Submission failed', error);
    }
  };

  return (
    <div className="w-full">
      <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
      
      {isSuccess && (
        <div className="mb-6 p-4 rounded-lg bg-sage-500/10 border border-sage-500/20 text-sage-600 dark:text-sage-400 flex items-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
          Message sent successfully! I'll get back to you soon.
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground/70 mb-1">Name</label>
          <input 
            id="name"
            type="text" 
            className={`w-full px-4 py-3 rounded-lg bg-background border ${errors.name ? 'border-red-500' : 'border-black/20 dark:border-white/20'} focus:outline-none focus:ring-2 focus:ring-sage-500 transition-shadow`}
            placeholder="John Doe"
            {...register("name", { required: "Name is required" })} 
          />
          {errors.name && <span className="text-red-500 text-xs mt-1 block">{errors.name.message}</span>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground/70 mb-1">Email</label>
          <input 
            id="email"
            type="email" 
            className={`w-full px-4 py-3 rounded-lg bg-background border ${errors.email ? 'border-red-500' : 'border-black/20 dark:border-white/20'} focus:outline-none focus:ring-2 focus:ring-sage-500 transition-shadow`}
            placeholder="john@example.com"
            {...register("email", { 
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "invalid email address"
              }
            })} 
          />
          {errors.email && <span className="text-red-500 text-xs mt-1 block">{errors.email.message}</span>}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-foreground/70 mb-1">Message</label>
          <textarea 
            id="message"
            rows="4"
            className={`w-full px-4 py-3 rounded-lg bg-background border ${errors.message ? 'border-red-500' : 'border-black/20 dark:border-white/20'} focus:outline-none focus:ring-2 focus:ring-sage-500 transition-shadow resize-none`}
            placeholder="Tell me about your project..."
            {...register("message", { required: "Message is required" })} 
          ></textarea>
          {errors.message && <span className="text-red-500 text-xs mt-1 block">{errors.message.message}</span>}
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-foreground text-background font-semibold py-3 px-6 rounded-lg hover:bg-foreground/90 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-foreground focus:ring-offset-background disabled:opacity-70 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <svg className="animate-spin h-5 w-5 text-background" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
          ) : (
            <>Send Message <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></>
          )}
        </button>
      </form>
    </div>
  );
}
