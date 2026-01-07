"use client";

import { useState } from "react";
import FormOne from "./FormOne";
import FormTwo from "./FormTwo";

export default function FormContainer() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    Form_API: "", 
    radioChoice: "YES",
    code: "Edjgk12Df",
    message: ""
  });

  return (
    <>
      {step === 1 && (
        <FormOne
          data={formData}
          setData={setFormData}
          onNext={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <FormTwo
          data={formData}
          setData={setFormData}
          onBack={() => setStep(1)}
        />
      )}
    </>
  );
}
