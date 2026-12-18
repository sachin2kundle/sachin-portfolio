
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Instagram,
  Linkedin,
  Check
} from 'lucide-react';
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { PERSONAL_DATA } from '../data/config';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Logo Design',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const [submittedName, setSubmittedName] = useState('');

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   setSending(true);
  //   setSubmitted(false);
  //   setError('');

  //   // Save name before clearing the form
  //   setSubmittedName(formData.name);

  //   const templateParams = {
  //     name: formData.name,
  //     email: formData.email,
  //     phone: formData.phone || 'Not provided',
  //     projectType: formData.projectType,
  //     message: formData.message
  //   };

  //   try {
  //     // ------------------------------------
  //     // 1. Notification email → YOU
  //     // ------------------------------------
  //     await emailjs.send(
  //       'service_kbk5gmc',
  //       'template_6k1w01r',
  //       templateParams,
  //       '0L_FqbX0j2COihMkB'
  //     );

  //     // ------------------------------------
  //     // 2. Thank-you email → CUSTOMER
  //     // ------------------------------------
  //     await emailjs.send(
  //       'service_kbk5gmc',
  //       'template_fvxgbto',
  //       templateParams,
  //       '0L_FqbX0j2COihMkB'
  //     );

  //     // Success
  //     setSubmitted(true);

  //     // Clear form
  //     setFormData({
  //       name: '',
  //       email: '',
  //       phone: '',
  //       projectType: 'Logo Design',
  //       message: ''
  //     });

  //   } catch (error) {
  //     console.error('EmailJS Error:', error);

  //     setError(
  //       'Unable to send your message right now. Please try again.'
  //     );

  //   } finally {
  //     setSending(false);
  //   }
  // };

const handleSubmit = async (e) => {
  e.preventDefault();

  setSubmitted(false);
  setError('');

  const name = formData.name.trim();
  const email = formData.email.trim();
  const phone = formData.phone.trim();
  const projectType = formData.projectType.trim();
  const message = formData.message.trim();

  // -----------------------------
  // REQUIRED FIELD VALIDATION
  // -----------------------------

  if (!name) {
    setError('Please enter your name.');
    return;
  }

  if (!email) {
    setError('Please enter your email address.');
    return;
  }

  // Email must contain @ and valid domain
  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    setError('Please enter a valid email address, e.g. example@gmail.com');
    return;
  }

  // Phone required
  if (!phone) {
    setError('Please enter your mobile number.');
    return;
  }

  // Phone must be exactly 10 digits
  const phoneRegex = /^\d{10}$/;

  if (!phoneRegex.test(phone)) {
    setError('Mobile number must contain exactly 10 digits.');
    return;
  }

  if (!projectType) {
    setError('Please select a project type.');
    return;
  }

  if (!message) {
    setError('Please enter your message.');
    return;
  }

  // -----------------------------
  // START SENDING
  // -----------------------------

  setSending(true);

  setSubmittedName(name);

  const templateParams = {
    name,
    email,
    phone,
    projectType,
    message
  };

  try {
    // Email → YOU
    await emailjs.send(
      'service_kbk5gmc',
      'template_6k1w01r',
      templateParams,
      '0L_FqbX0j2COihMkB'
    );

    // Thank-you email → CUSTOMER
    await emailjs.send(
      'service_kbk5gmc',
      'template_fvxgbto',
      templateParams,
      '0L_FqbX0j2COihMkB'
    );

    setSubmitted(true);

    setFormData({
      name: '',
      email: '',
      phone: '',
      projectType: 'Logo Design',
      message: ''
    });

  } catch (error) {
    console.error('EmailJS Error:', error);

    setError(
      'Unable to send your message right now. Please try again.'
    );

  } finally {
    setSending(false);
  }
};


  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="px-6 max-w-6xl mx-auto">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
            Let's Create Something Great
          </h1>

          <p className="text-xl text-gray-400">
            Have an idea, project, or creative challenge? Let's turn it
            into something visually meaningful.
          </p>
        </motion.div>

        {/* Contact Content */}
        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* Error Message */}
            {error && (
              <motion.div
                className="p-4 rounded-lg bg-red-900/30 border border-red-400/50 text-red-300"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {error}
              </motion.div>
            )}

            {/* Name */}
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value
                })
              }
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:border-amber-400/50 focus:outline-none focus:ring-1 focus:ring-amber-400/20 transition"
              required
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value
                })
              }
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:border-amber-400/50 focus:outline-none focus:ring-1 focus:ring-amber-400/20 transition"
              required
            />

            {/* Phone */}
            <input
              type="tel"
              placeholder="Your Phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  phone: e.target.value
                })
              }
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:border-amber-400/50 focus:outline-none focus:ring-1 focus:ring-amber-400/20 transition"
            />

            {/* Project Type */}
            <select
              value={formData.projectType}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  projectType: e.target.value
                })
              }
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-800 rounded-lg text-white focus:border-amber-400/50 focus:outline-none focus:ring-1 focus:ring-amber-400/20 transition"
            >
              {[
                'Logo Design',
                'Branding',
                'Social Media Design',
                'Poster Design',
                'Banner Design',
                'UI Design',
                'Photo Editing',
                'Other'
              ].map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            {/* Message */}
            <textarea
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  message: e.target.value
                })
              }
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:border-amber-400/50 focus:outline-none focus:ring-1 focus:ring-amber-400/20 transition resize-none h-32"
              required
            />

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={sending}
              className="w-full px-6 py-3 bg-gradient-to-r from-amber-400 to-amber-600 text-black font-bold rounded-lg hover:shadow-lg hover:shadow-amber-400/30 transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              whileHover={!sending ? { scale: 1.02 } : {}}
              whileTap={!sending ? { scale: 0.98 } : {}}
            >
              <Send size={18} />

              {sending ? 'Sending...' : 'Send Message'}
            </motion.button>

          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-2xl font-black text-white mb-8">
              {PERSONAL_DATA.name}
            </h2>

            <p className="text-gray-300 text-lg mb-8">
              {PERSONAL_DATA.title}
            </p>

            <div className="space-y-4 mb-10">

              {/* Email */}
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-400" />

                <a
                  href={`mailto:${PERSONAL_DATA.email}`}
                  className="text-gray-300 hover:text-white transition"
                >
                  {PERSONAL_DATA.email}
                </a>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-400" />

                <a
                  href={`tel:${PERSONAL_DATA.phone}`}
                  className="text-gray-300 hover:text-white transition"
                >
                  {PERSONAL_DATA.phone}
                </a>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-amber-400" />

                <span className="text-gray-300">
                  {PERSONAL_DATA.location}
                </span>
              </div>

            </div>

            {/* Social Links */}
            <div className="flex gap-4">

              <motion.a
                href={PERSONAL_DATA.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-gray-900/50 border border-gray-800 hover:border-amber-400/30 flex items-center justify-center text-gray-400 hover:text-amber-400 transition"
                whileHover={{ scale: 1.1, y: -4 }}
              >
                <Instagram size={18} />
              </motion.a>

              <motion.a
                href={PERSONAL_DATA.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-gray-900/50 border border-gray-800 hover:border-amber-400/30 flex items-center justify-center text-gray-400 hover:text-amber-400 transition"
              >
                <Linkedin size={18} />
              </motion.a>

            </div>
          </motion.div>

        </div>

        {/* SK Monogram */}
        <motion.div
          className="mt-20 flex justify-center"
          animate={{ rotate: 360 }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
        >
          <div className="text-9xl font-black text-amber-400/20">
            SK
          </div>
        </motion.div>

      </div>

      {/* ==========================================
          PHONEPE-STYLE SUCCESS MODAL
      ========================================== */}

      <AnimatePresence>
        {submitted && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >

            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 30 }}
              transition={{
                type: 'spring',
                stiffness: 250,
                damping: 20
              }}
              className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center shadow-2xl"
            >

              {/* Animated Check Circle */}
              <div className="flex justify-center mb-6">

                <motion.div
                  className="relative w-24 h-24 rounded-full bg-green-500 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 15,
                    delay: 0.15
                  }}
                >

                  {/* Outer pulse */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-4 border-green-400"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{
                      scale: 1.3,
                      opacity: [0, 0.6, 0]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: 1,
                      delay: 0.3
                    }}
                  />

                  {/* Check */}
                  <motion.div
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.35
                    }}
                  >
                    <Check
                      size={48}
                      strokeWidth={3}
                      className="text-white"
                    />
                  </motion.div>

                </motion.div>

              </div>

              {/* Title */}
              <motion.h2
                className="text-3xl font-black text-white mb-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Message Sent!
              </motion.h2>

              {/* Customer Name */}
              <motion.p
                className="text-xl text-green-400 font-semibold mb-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                Thank you, {submittedName}!
              </motion.p>

              {/* Description */}
              <motion.p
                className="text-gray-400 mb-7 leading-relaxed"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                Your enquiry has been successfully received.
                We will get back to you soon.
              </motion.p>

              {/* Close Button */}
              <motion.button
                onClick={() => setSubmitted(false)}
                className="px-8 py-3 bg-gradient-to-r from-amber-400 to-amber-600 text-black font-bold rounded-lg hover:shadow-lg hover:shadow-amber-400/30 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                Done
              </motion.button>

            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
