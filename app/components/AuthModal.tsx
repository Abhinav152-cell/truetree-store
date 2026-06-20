"use client";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "login" | "signup";
  formData: any;
  setFormData: any;
  onSubmit: () => void;
}

export default function AuthModal({
  isOpen,
  onClose,
  mode,
  formData,
  setFormData,
  onSubmit,
}: AuthModalProps) {

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[999]">

      <div className="bg-white w-[450px] p-8 rounded-3xl shadow-2xl">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-3xl font-bold">

            {mode === "login"
              ? "Login"
              : "Create Account"}

          </h2>

          <button
            onClick={onClose}
            className="text-2xl"
          >
            ×
          </button>

        </div>

        {mode === "signup" && (

          <>
            <input
              placeholder="Full Name"
              className="w-full border p-3 mb-3 rounded-xl"
              value={formData.name || ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
            />

            <input
              placeholder="Phone"
              className="w-full border p-3 mb-3 rounded-xl"
              value={formData.phone || ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  phone: e.target.value,
                })
              }
            />
          </>
        )}

        <input
          placeholder="Email"
          className="w-full border p-3 mb-3 rounded-xl"
          value={formData.email || ""}
          onChange={(e) =>
            setFormData({
              ...formData,
              email: e.target.value,
            })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 mb-5 rounded-xl"
          value={formData.password || ""}
          onChange={(e) =>
            setFormData({
              ...formData,
              password: e.target.value,
            })
          }
        />

        <button
          onClick={onSubmit}
          className="w-full bg-[#79c707] text-white py-3 rounded-full font-bold"
        >
          {mode === "login"
            ? "Login"
            : "Signup"}
        </button>

      </div>

    </div>
  );
}