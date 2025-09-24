import { useState, type ChangeEvent, type FormEvent, type FC } from 'react';
import { Mail, Phone, MapPin } from "lucide-react";

// Type for form data
interface FormData {
  name: string;
  email: string;
  message: string;
}

const App: FC = () => {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' });

  // Handle input changes
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you shortly.');
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 dark:bg-black dark:text-white flex flex-col font-sans">
      <main className="flex-grow max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-black rounded-lg p-6 lg:p-12">
          <div className="text-center md:text-left">
            <h2 className="text-xl sm:text-2xl font-bold mb-2">Our Organization</h2>
            <p className="text-purple-800 dark:text-gray-400 mb-6">
              We're here to help! Reach out to us with any questions or feedback.
            </p>
          </div>

          {/* Contact Info Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="flex items-center justify-center md:justify-start bg-gray-100 dark:bg-gray-800 border border-purple-800 p-4 rounded-lg text-sm sm:text-base gap-2">
              <Mail className="w-5 h-5 text-[#6334b9]" />
              <span>amohacodes@gmail.com</span>
            </div>

            <div className="flex items-center justify-center md:justify-start bg-gray-100 dark:bg-gray-800 border border-purple-800 p-4 rounded-lg text-sm sm:text-base gap-2">
              <Phone className="w-5 h-5 text-[#6334b9]" />
              <span>+91 9760564433</span>
            </div>

            <div className="flex items-center justify-center md:justify-start bg-gray-100 dark:bg-gray-800 border border-purple-800 p-4 rounded-lg text-sm sm:text-base gap-2">
              <MapPin className="w-5 h-5 text-[#6334b9]" />
              <span>Delhi Road, Moradabad, 244001 India</span>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold mb-8 text-center md:text-left">Contact Us</h2>
            <form onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter Your Name"
                    className="w-full px-4 py-3 bg-purple-100 dark:bg-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-[#6334b9] dark:text-white"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter Your Email"
                    className="w-full px-4 py-3 bg-purple-100 dark:bg-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-[#6334b9] dark:text-white"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message..."
                  className="w-full px-4 py-3 bg-purple-100 dark:bg-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-[#6334b9] dark:text-white"
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="bg-purple-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 hover:bg-purple-800"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
