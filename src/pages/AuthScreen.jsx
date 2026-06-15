import { useCartStore } from "../store/useCartStore";

export default function AuthScreen() {
  const { isCheckoutStage, setIsCheckoutStage } = useCartStore();

  if (!isCheckoutStage) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-[#111217] min-h-screen text-white flex flex-col items-center justify-center p-6 antialiased overflow-y-auto">
      <div className="w-full max-w-md text-center space-y-4 my-auto">
        <h1 className="text-4xl font-serif font-extrabold tracking-tight italic">Wolt</h1>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Create an account or log in</h2>
          <p className="text-sm text-gray-400">Log in below or create a new Wolt account.</p>
        </div>

        <div className="space-y-3">
          <button className="w-full py-3.5 bg-[#1a1d2e] rounded-xl font-bold flex items-center justify-center gap-3 border border-white/5 hover:bg-[#23273f] cursor-pointer transition-all">
            <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Continue with Google
          </button>
          <button className="w-full py-3.5 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-gray-100 cursor-pointer transition-all">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.05 2.26.68 3.08.68.74 0 1.83-.73 3.31-.62 2.65.11 3.97 1.48 4.1 1.65-2.52 1.48-2.06 4.96.42 5.92-.76 2.13-1.95 4.34-2.91 5.34zm-5.05-13.6c-.2-2.22 1.65-4.14 3.75-4.32.32 2.45-2.12 4.41-3.75 4.32z" />
            </svg>
            Continue with Apple
          </button>
          <button className="w-full py-3.5 bg-[#2d68e6] rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-[#255bc4] cursor-pointer transition-all">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H7.5v-3H10V9.5C10 7.03 11.46 5.6 13.72 5.6c1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 3H13.06v6.8c4.56-.93 8-4.96 8-9.8z" />
            </svg>
            Continue with Facebook
          </button>
        </div>

        <div className="relative flex items-center justify-center py-2">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
          <span className="relative bg-[#111217] px-3 text-xs text-gray-500 uppercase tracking-wider">or continue with email</span>
        </div>

        <div className="space-y-4">
          <div className="text-left">
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Enter your email</label>
            <input type="email" className="w-full bg-[#1b1e30] border border-transparent focus:border-[#00c2e8] rounded-xl p-3.5 text-sm text-white focus:outline-none" />
          </div>
          <button onClick={() => setIsCheckoutStage(false)} className="text-xs text-[#00c2e8] hover:underline block mt-2 cursor-pointer">← Back</button>
        </div>
      </div>
    </div>
  );
}
