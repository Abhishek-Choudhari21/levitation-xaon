"use client";

type Props = {
  data: any;
  setData: Function;
  onBack: () => void;
};

const XANO_URL =
  "https://x8ki-letl-twmt.n7.xano.io/api:LT4kChEv/submit";

export default function FormTwo({ data, setData, onBack }: Props) {
  const submitForm = async () => {
    try {
      const res = await fetch(XANO_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          password: data.password,
          form_api: "form_2",
          code: data.code,
          message: data.message
        })
      });

      if (!res.ok) throw new Error();
      alert("Form submitted successfully ✅");
    } catch {
      alert("Email already exists");
    }
  };

  return (
   <section className="hero" style={{ position: "relative" }}>
  {/* FORM TWO ELLIPSE */}
  <div className="ellipse-green-right" />

  <div className="form-panel form-two">
    {/* HEADING */}
    <h1 className="form-title">Form Heading</h1>
    <p className="form-desc">
      This is basic signup page which is used for levitation assignment purpose.
    </p>

    {/* RADIO */}
    <div className="group">
      <label className="label">Enter Radio button</label>

      <div className="radio-row">
        {["YES", "NO"].map((v) => (
          <button
            key={v}
            className={`radio-btn ${data.radioChoice === v ? "active" : ""}`}
            onClick={() => setData({ ...data, radioChoice: v })}
          >
            {v}
          </button>
        ))}
      </div>

      <span className="helper">
        This name will be displayed with your inquiry
      </span>
    </div>

    {/* COPY CODE */}
    <div className="group">
      <label className="label">Copy this code</label>

      <div className="copy-box">
        <span>{data.code}</span>
        <button
          className="copy-btn"
          onClick={() => navigator.clipboard.writeText(data.code)}
        >
          📋
        </button>
      </div>

      <span className="helper">
        This input is to copy the code
      </span>
    </div>

    {/* MESSAGE */}
    <div className="group">
      <label className="label">Message</label>

      <textarea
        className="message-box"
        placeholder="Enter the text"
        value={data.message}
        onChange={(e) =>
          setData({ ...data, message: e.target.value })
        }
      />

      <span className="helper">
        Any further updates will be forwarded on this Email ID
      </span>
    </div>

    {/* ACTIONS */}
    <div className="actions">
      <button className="btn-back" onClick={onBack}>
        Back
      </button>
      <button className="btn-submit" onClick={submitForm}>
        Submit
      </button>
    </div>
  </div>

  <div className="image-panel" />
</section>

  );
}
