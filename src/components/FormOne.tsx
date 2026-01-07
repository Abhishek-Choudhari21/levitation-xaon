"use client";

type Props = {
  data: {
    name: string;
    email: string;
    password: string;
  };
  setData: (data: any) => void;
  onNext: () => void;
};

export default function FormOne({ data, setData, onNext }: Props) {
  return (
    <section className="hero">
      {/* LEFT GREEN ELLIPSE (FIGMA BACKGROUND) */}
      <div className="ellipse-green-left" />

      {/* FORM PANEL */}
      <div className="form-panel form-one">
        {/* HEADING */}
        <h1 className="form-title">Form Heading</h1>
        <p className="form-desc">
          This is basic signup page which is used for levitation assignment purpose.
        </p>

        {/* NAME */}
        <div className="field">
          <label>Enter your name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={data.name}
            onChange={(e) =>
              setData({ ...data, name: e.target.value })
            }
          />
          <small>This name will be displayed with your inquiry</small>
        </div>

        {/* EMAIL */}
        <div className="field">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter Email ID"
            value={data.email}
            onChange={(e) =>
              setData({ ...data, email: e.target.value })
            }
          />
          <small>This email will be displayed with your inquiry</small>
        </div>

        {/* PASSWORD */}
        <div className="field">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter the Password"
            value={data.password}
            onChange={(e) =>
              setData({ ...data, password: e.target.value })
            }
          />
          <small>
            Any further updates will be forwarded on this Email ID
          </small>
        </div>

        {/* ACTION */}
        <button className="next-btn" onClick={onNext}>
          Next step
        </button>
      </div>

      {/* IMAGE PANEL */}
      <div className="image-panel">
        <div className="ellipse-blue" />
      </div>
    </section>
  );
}
