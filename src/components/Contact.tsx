import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({
  name: "",
  email: "",
  phone: "",
  message: ""
});
  
  const [submitted, setSubmitted] = useState(false);

  const validateForm = () => {
  let newErrors: any = {};

  // Name
  if (!formData.name.trim()) {
    newErrors.name = "Name is required.";
  }

  // Email
  if (!formData.email.trim()) {
    newErrors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    newErrors.email = "Enter a valid email ID.";
  }

  // Phone (optional, but check if typed)
  if (formData.phone.trim() && !/^[0-9]{10}$/.test(formData.phone)) {
    newErrors.phone = "Enter a valid 10-digit phone number.";
  }

  // ❌ MESSAGE VALIDATION REMOVED COMPLETELY

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!validateForm()) {
    return; // Stop submit if validation fails
  }

  try {
    const response = await fetch("http://localhost/ai-sudarshan/api/contact.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (result.status === "success") {
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
      setErrors({ name: "", email: "", phone: "", message: "" });

      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    } else {
      alert("Error: " + result.message);
    }
  } catch (error) {
    alert("Something went wrong. Check PHP API.");
  }
};

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block w-12 h-1 bg-[#d4a574] mb-6"></div>
          <h2 className="font-['Montserrat'] text-4xl md:text-5xl text-[#1a2332] mb-4">Let's Print Something Beautiful Together</h2>
          <p className="font-['Lora'] text-xl text-gray-700">
            Have a project in mind? We'd love to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-2">
            <h3 className="font-['Montserrat'] text-2xl text-[#1a2332] mb-8">Get In Touch</h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#d4a574] rounded-sm flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-white" size={22} />
                </div>
                <div>
                  <div className="font-['Montserrat'] text-[#1a2332] mb-1 font-semibold">Address</div>
                  <p className="font-['Lora'] text-gray-600 leading-relaxed">
                    Premier Prints Building<br />
                    123, Industrial Estate<br />
                    Andheri East, Mumbai 400069<br />
                    Maharashtra, India
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#d4a574] rounded-sm flex items-center justify-center flex-shrink-0">
                  <Phone className="text-white" size={22} />
                </div>
                <div>
                  <div className="font-['Montserrat'] text-[#1a2332] mb-1 font-semibold">Phone</div>
                  <p className="font-['Lora'] text-gray-600">+91 22 1234 5678</p>
                  <p className="font-['Lora'] text-gray-600">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#d4a574] rounded-sm flex items-center justify-center flex-shrink-0">
                  <Mail className="text-white" size={22} />
                </div>
                <div>
                  <div className="font-['Montserrat'] text-[#1a2332] mb-1 font-semibold">Email</div>
                  <p className="font-['Lora'] text-gray-600">info@premierprints.com</p>
                  <p className="font-['Lora'] text-gray-600">sales@premierprints.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#d4a574] rounded-sm flex items-center justify-center flex-shrink-0">
                  <Clock className="text-white" size={22} />
                </div>
                <div>
                  <div className="font-['Montserrat'] text-[#1a2332] mb-1 font-semibold">Working Hours</div>
                  <p className="font-['Lora'] text-gray-600">Monday – Saturday</p>
                  <p className="font-['Lora'] text-gray-600">9:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-[#f8f9fa] border-2 border-gray-200 rounded-sm h-64 flex items-center justify-center overflow-hidden">
              <div className="text-center text-gray-500">
                <MapPin size={48} className="mx-auto mb-2 opacity-50" />
                <p className="font-['Montserrat'] text-sm">Andheri East, Mumbai</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
         <div className="lg:col-span-3">
  <div className="bg-[#f8f9fa] rounded-sm p-8 md:p-10 border-2 border-gray-200">
    <h3 className="font-['Montserrat'] text-2xl text-[#1a2332] mb-6">Send Us a Message</h3>
    <p className="font-['Lora'] text-gray-600 mb-8">
      Fill out the form below and our team will get back to you within 24 hours.
    </p>

    {submitted ? (
      <div className="bg-white border-2 border-[#d4a574] rounded-sm p-8 text-center">
        <div className="text-[#d4a574] mb-3 text-5xl">✓</div>
        <div className="font-['Montserrat'] text-[#1a2332] text-xl mb-2 font-semibold">
          Thank you for reaching out!
        </div>
        <p className="font-['Lora'] text-gray-600">We'll get back to you within 24 hours.</p>
      </div>
    ) : (
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* NAME */}
        <div>
          <label className="block font-['Montserrat'] text-[#1a2332] mb-2 font-medium">
            Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-sm border-2 border-gray-200 focus:border-[#d4a574] bg-white"
            placeholder="Your name"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* EMAIL */}
        <div>
          <label className="block font-['Montserrat'] text-[#1a2332] mb-2 font-medium">
            Email *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-sm border-2 border-gray-200 focus:border-[#d4a574] bg-white"
            placeholder="your.email@example.com"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* PHONE */}
        <div>
          <label className="block font-['Montserrat'] text-[#1a2332] mb-2 font-medium">
            Phone
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-sm border-2 border-gray-200 focus:border-[#d4a574] bg-white"
            placeholder="+91 98765 43210"
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
          )}
        </div>

        {/* MESSAGE */}
        <div>
          <label className="block font-['Montserrat'] text-[#1a2332] mb-2 font-medium">
            Message *
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={6}
            className="w-full px-4 py-3 rounded-sm border-2 border-gray-200 focus:border-[#d4a574] resize-none bg-white"
            placeholder="Tell us about your project..."
          />
        
        </div>

        <button
          type="submit"
          className="w-full bg-[#d4a574] text-white px-8 py-4 rounded-sm hover:bg-[#c49563] transition-all inline-flex items-center justify-center gap-3 group shadow-lg hover:shadow-xl font-['Montserrat'] font-medium"
        >
          <span>Send Message</span>
          <Send className="group-hover:translate-x-1 transition-transform" size={20} />
        </button>
      </form>
    )}
  </div>
          </div>
        </div>
      </div>
    </section>
  );
}
