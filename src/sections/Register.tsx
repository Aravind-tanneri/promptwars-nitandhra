import { event } from "../data/event";
import { RegisterButton } from "../components/RegisterButton";

function RegisterIllustration() {
  return (
    <div
      aria-hidden="true"
      className="flex select-none flex-col items-center justify-center gap-3 sm:items-end"
    >
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Left yellow curly brace */}
        <svg
          viewBox="0 0 36 84"
          className="h-16 w-7 transition-transform duration-300 group-hover:-translate-x-1.5 sm:h-20 sm:w-8"
          fill="none"
        >
          <path
            d="M28 6H20C15.5817 6 12 9.58172 12 14V31C12 35.4183 8.41828 39 4 39V45C8.41828 45 12 48.5817 12 53V70C12 74.4183 15.5817 78 20 78H28V68H22V51C22 46.5 19.5 43.5 16 42C19.5 40.5 22 37.5 22 33V16H28V6Z"
            fill="#FDE68A"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Center text + floating blue AI hexagon */}
        <div className="flex items-center gap-2.5">
          <div className="font-display text-xl font-bold leading-tight tracking-tight sm:text-2xl">
            <div className="text-gdg-gradient">Prompt</div>
            <div className="text-gdg-gradient">Wars</div>
          </div>

          <svg
            viewBox="0 0 44 48"
            className="animate-gdg-float h-10 w-9 shrink-0 transition-transform duration-300 group-hover:rotate-12 sm:h-11 sm:w-10"
            fill="none"
          >
            <path
              d="M22 3L39.3205 13V33L22 43L4.67949 33V13L22 3Z"
              fill="#4285F4"
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M22 13L24.5 20.5L32 23L24.5 25.5L22 33L19.5 25.5L12 23L19.5 20.5L22 13Z"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Right yellow curly brace */}
        <svg
          viewBox="0 0 36 84"
          className="h-16 w-7 transition-transform duration-300 group-hover:translate-x-1.5 sm:h-20 sm:w-8"
          fill="none"
        >
          <path
            d="M8 6H16C20.4183 6 24 9.58172 24 14V31C24 35.4183 27.5817 39 32 39V45C27.5817 45 24 48.5817 24 53V70C24 74.4183 20.4183 78 16 78H8V68H14V51C14 46.5 16.5 43.5 20 42C16.5 40.5 14 37.5 14 33V16H8V6Z"
            fill="#FDE68A"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Three animated green dots */}
      <div className="flex items-center gap-2 pr-2">
        <span
          className="animate-gdg-dot h-3.5 w-3.5 rounded-full border-2 border-slate-800 bg-[#4ADE80]"
          style={{ animationDelay: "0ms" }}
        />
        <span
          className="animate-gdg-dot h-3.5 w-3.5 rounded-full border-2 border-slate-800 bg-[#4ADE80]"
          style={{ animationDelay: "220ms" }}
        />
        <span
          className="animate-gdg-dot h-3.5 w-3.5 rounded-full border-2 border-slate-800 bg-[#4ADE80]"
          style={{ animationDelay: "440ms" }}
        />
      </div>
    </div>
  );
}

export function Register() {
  return (
    <section id="register" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#e8f1ff] via-[#eef4ff] to-[#efeaff] p-6 shadow-2xs transition-shadow duration-300 hover:shadow-md sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-gdg-gradient inline-block font-mono text-xs font-semibold uppercase tracking-widest">
                Registration
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                <span className="text-gdg-gradient">
                  {event.register.heading}
                </span>
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-700">
                {event.register.description}
              </p>
              <div className="mt-7">
                <RegisterButton size="lg" />
              </div>
            </div>

            <div className="lg:col-span-5">
              <RegisterIllustration />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
