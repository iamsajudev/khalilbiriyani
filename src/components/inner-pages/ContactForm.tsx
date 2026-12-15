"use client";

export default function ContactForm() {
  return (
    <div className="kbh-cf-wrapper">
      <form
        id="contact-form"
        className="contact-form-box kbh-cf-form"
      >
        <div className="row g-3 align-items-stretch">
          <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".2s">
            <div className="form-clt kbh-cf-field">
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="kbh-cf-control text-black"
                required
              />
            </div>
          </div>

          <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
            <div className="form-clt kbh-cf-field">
              <input
                type="email"
                name="email"
                placeholder="Your email"
                className="kbh-cf-control text-black"
                required
              />
            </div>
          </div>

          <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".4s">
            <div className="form-clt kbh-cf-field">
              <input
                type="tel"
                name="phone"
                placeholder="Phone number"
                className="kbh-cf-control text-black"
              />
            </div>
          </div>

          <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
            <div className="form-clt kbh-cf-field">
              <input
                type="text"
                name="subject"
                placeholder="Subject (optional)"
                className="kbh-cf-control text-black"
              />
            </div>
          </div>

          <div
            className="col-12 col-lg-12 kbh-cf-message-col wow fadeInUp"
            data-wow-delay=".8s"
          >
            <div className="form-clt kbh-cf-field kbh-cf-textarea-wrap">
              <textarea
                name="message"
                placeholder="Your message..."
                className="kbh-cf-control kbh-cf-textarea text-black"
                rows={5}
                required
              />
            </div>
          </div>

          <div className="col-12 col-lg-12 wow fadeInUp" data-wow-delay=".9s">
            <div className="contact-button pt-1">
              <button
                type="submit"
                className="theme-btn kbh-cf-submit"
                disabled
              >
                Submissions unavailable
              </button>
            </div>
          </div>
        </div>
      </form>

      <div className="kbh-cf-status mt-3" role="status">
        Contact messages cannot be sent because the backend does not provide a
        contact submission API. Please call the restaurant directly.
      </div>

      <style jsx global>{`
        .kbh-cf-wrapper,
        .kbh-cf-form,
        .kbh-cf-form .row {
          width: 100% !important;
          max-width: 100% !important;
        }

        .kbh-cf-message-col {
          width: 100% !important;
          max-width: 100% !important;
          flex: 0 0 100% !important;
        }

        .kbh-cf-field,
        .kbh-cf-textarea-wrap {
          width: 100% !important;
          max-width: 100% !important;
        }

        .kbh-cf-control {
          width: 100% !important;
          max-width: 100% !important;
          display: block !important;
          background-color: #ffffff;
          color: #171717;
          border: 1px solid #d5dae0;
          border-radius: 10px;
          padding: 13px 16px;
          font-size: 0.95rem;
          line-height: 1.5;
          box-sizing: border-box;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .kbh-cf-control::placeholder {
          color: #7c848d;
        }

        .kbh-cf-control:focus {
          outline: none;
          border-color: #e64103;
          box-shadow: 0 0 0 3px rgba(230, 65, 3, 0.12);
        }

        .kbh-cf-textarea {
          min-height: 130px;
          resize: vertical;
        }

        .kbh-cf-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background-color: #ffc222;
          color: #171717;
          font-weight: 700;
          border: none;
          border-radius: 10px;
          padding: 13px 26px;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(255, 194, 34, 0.28);
          transition: background-color 0.2s ease, transform 0.2s ease;
        }

        .kbh-cf-submit:hover {
          background-color: #f5b614;
          color: #171717;
          transform: translateY(-1px);
        }

        .kbh-cf-submit:disabled {
          cursor: not-allowed;
          opacity: 0.65;
          transform: none;
        }

        .kbh-cf-status {
          padding: 12px 16px;
          border-radius: 10px;
          background-color: #fff6de;
          border: 1px solid #ffd875;
          color: #5c4200;
          font-size: 0.88rem;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}