import { useState } from "react";
import { GoogleLoginButton } from "./GoogleLoginButton";
import { EmailLoginForm } from "./EmailLoginForm";

type LoginTab = "google" | "email";

const tabs: { id: LoginTab; label: string }[] = [
  { id: "google", label: "Google" },
  { id: "email", label: "Email" },
];

export function LoginPage() {
  const [activeTab, setActiveTab] = useState<LoginTab>("google");

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 p-4 light:bg-slate-50">
      <div className="w-full max-w-sm rounded-lg border border-slate-700 bg-slate-800 p-6 light:border-slate-200 light:bg-white">
        <h1 className="mb-1 text-2xl font-bold text-slate-100 light:text-slate-900">
          DevBoard
        </h1>
        <p className="mb-6 text-sm text-slate-400 light:text-slate-500">
          Inicia sesión para empezar a colaborar.
        </p>

        <div className="mb-6 flex gap-1 rounded-md bg-slate-900 p-1 light:bg-slate-100">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 rounded-sm px-3 py-1.5 text-sm font-medium transition ${
                activeTab === tab.id
                  ? "bg-slate-700 text-slate-100 light:bg-white light:text-slate-900"
                  : "text-slate-400 hover:text-slate-200 light:text-slate-500 light:hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "google" && <GoogleLoginButton />}
        {activeTab === "email" && <EmailLoginForm />}
      </div>
    </div>
  );
}
