import React, { useState } from 'react';
import { Mail, Github, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Since there's no backend, we'll just show a success message
    // In a real scenario, you'd send this to a backend service
    console.log('Form data:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <main className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 text-center">
          Get in Touch
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Have a question, suggestion, or found a bug? We'd love to hear from you!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white dark:bg-slate-800 p-8 rounded-xl text-center">
            <Mail className="w-12 h-12 mx-auto text-sky-600 dark:text-sky-400 mb-4" />
            <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
              Email
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              contact@pdftools.com
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-8 rounded-xl text-center">
            <Github className="w-12 h-12 mx-auto text-sky-600 dark:text-sky-400 mb-4" />
            <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
              GitHub
            </h3>
            <a
              href="https://github.com"
              className="text-gray-600 dark:text-gray-400 text-sm hover:text-sky-600 dark:hover:text-sky-400 transition"
            >
              github.com/pdftools
            </a>
          </div>

          <div className="bg-white dark:bg-slate-800 p-8 rounded-xl text-center">
            <Send className="w-12 h-12 mx-auto text-sky-600 dark:text-sky-400 mb-4" />
            <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
              Response Time
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Usually within 24 hours
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-8 rounded-xl max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Send us a Message
          </h2>

          {submitted ? (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg text-green-800 dark:text-green-200">
              Thank you for your message! We'll get back to you soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:border-transparent resize-none"
                  placeholder="Tell us what you think..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-lg transition"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
};

export default Contact;
