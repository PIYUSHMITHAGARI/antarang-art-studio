import { useState } from 'react';
import emailjs from '@emailjs/browser';
import '../styles/AdmissionEnquiry.css';

const courses = [
  'Drawing & Painting',
  'Singing Classes',
  'Tabla Classes',
  'Harmonium',
  'Guitar',
  'Calligraphy',
  'Canvas Painting',
  'Sketching & Shading',
  'Creative Art & Craft Workshops',
];

function AdmissionEnquiry() {
  const initialForm = {
    academicYear: '2027-2028',
    course: '',
    studentClass: '',
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    message: '',
  };

  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus({ type: '', message: '' });

    const templateParams = {
      user_name: formData.studentName,
      user_email: formData.email,
      user_phone: formData.phone,
      subject: `Admission Enquiry - ${formData.course}`,

      message: `
Academic Year: ${formData.academicYear}
Course: ${formData.course}
Current Class: ${formData.studentClass}

Student Name: ${formData.studentName}
Parent/Guardian Name: ${formData.parentName || 'Not provided'}
Email: ${formData.email}
Mobile Number: ${formData.phone}

Additional Message:
${formData.message || 'No additional message'}
      `,
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus({
        type: 'success',
        message: 'Your admission enquiry has been submitted successfully! We will contact you soon.',
      });

      setFormData(initialForm);

    } catch (error) {
      console.error('Admission enquiry error:', error);

      setStatus({
        type: 'error',
        message: 'Unable to submit your enquiry. Please try again or contact the academy directly.',
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="admission-section" id="admission-enquiry">

      <div className="admission-heading">
        <span>JOIN ANTARANG ART STUDIO</span>
        <h2>Start Your Creative Journey!</h2>
        <div className="admission-line"></div>
        <p>
          Interested in joining our academy? Fill out the admission
          enquiry form and our team will get in touch with you.
        </p>
      </div>

      <div className="admission-form-card">

        <div className="admission-form-title">
          <h3>Admission Enquiry</h3>
          <p>2027–2028 Academic Year</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="admission-form-grid">

            <div className="admission-field">
              <label htmlFor="academicYear">
                Academic Year <span>*</span>
              </label>

              <select
                id="academicYear"
                name="academicYear"
                value={formData.academicYear}
                onChange={handleChange}
                required
              >
                <option value="2027-2028">2027–2028</option>
                <option value="2028-2029">2028–2029</option>
              </select>
            </div>

            <div className="admission-field">
              <label htmlFor="course">
                Select Course <span>*</span>
              </label>

              <select
                id="course"
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
              >
                <option value="">Select Course</option>

                {courses.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
            </div>

            <div className="admission-field">
              <label htmlFor="studentClass">
                Select Class (Standard) <span>*</span>
              </label>

              <select
                id="studentClass"
                name="studentClass"
                value={formData.studentClass}
                onChange={handleChange}
                required
              >
                <option value="">Select Current Class</option>
                <option value="Nursery">Nursery</option>
                <option value="Junior KG">Junior KG</option>
                <option value="Senior KG">Senior KG</option>
                <option value="1st Standard">1st Standard</option>
                <option value="2nd Standard">2nd Standard</option>
                <option value="3rd Standard">3rd Standard</option>
                <option value="4th Standard">4th Standard</option>
                <option value="5th Standard">5th Standard</option>
                <option value="6th Standard">6th Standard</option>
                <option value="7th Standard">7th Standard</option>
                <option value="8th Standard">8th Standard</option>
                <option value="9th Standard">9th Standard</option>
                <option value="10th Standard">10th Standard</option>
                <option value="11th Standard">11th Standard</option>
                <option value="12th Standard">12th Standard</option>
                <option value="College">College</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="admission-field">
              <label htmlFor="studentName">
                Student Name <span>*</span>
              </label>

              <input
                type="text"
                id="studentName"
                name="studentName"
                placeholder="Enter student name"
                value={formData.studentName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admission-field">
              <label htmlFor="parentName">
                Parent / Guardian Name
              </label>

              <input
                type="text"
                id="parentName"
                name="parentName"
                placeholder="Enter parent name"
                value={formData.parentName}
                onChange={handleChange}
              />
            </div>

            <div className="admission-field">
              <label htmlFor="email">
                Email Address <span>*</span>
              </label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admission-field">
              <label htmlFor="phone">
                Mobile Number <span>*</span>
              </label>

              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter 10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[6-9][0-9]{9}"
                maxLength="10"
                title="Enter a valid 10-digit Indian mobile number"
                required
              />
            </div>

          </div>

          <div className="admission-field admission-message-field">
            <label htmlFor="message">
              Additional Message
            </label>

            <textarea
              id="message"
              name="message"
              placeholder="Tell us if you have any questions..."
              rows="4"
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          <div className="admission-consent">
            <input
              type="checkbox"
              id="admissionConsent"
              required
            />

            <label htmlFor="admissionConsent">
              I agree to be contacted by Antarang Art Studio
              regarding course and admission information.
            </label>
          </div>

          {status.message && (
            <div
              className={`admission-status ${status.type}`}
              role="status"
            >
              {status.message}
            </div>
          )}

          <button
            type="submit"
            className="admission-submit-btn"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Admission Enquiry'}
          </button>

          <p className="admission-note">
            Our team will contact you after receiving your enquiry.
          </p>

        </form>
      </div>

    </section>
  );
}

export default AdmissionEnquiry;
