interface StepProgressProps {
    currentStep: number;
    steps: Array<{
      title: string;
      status: "completed" | "current" | "upcoming";
    }>;
  }
  
  export function StepProgress({ currentStep, steps }: StepProgressProps) {
    return (
      <div className="w-full max-w-3xl mx-auto mb-8">
        <div className="relative flex justify-between">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center relative z-10">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 
                ${
                  step.status === "completed"
                    ? "bg-black text-white border-black"
                    : step.status === "current"
                    ? "bg-white border-black"
                    : "bg-white border-gray-300"
                }`}
              >
                {step.status === "completed" ? (
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  <div
                    className={`w-2 h-2 rounded-full ${
                      step.status === "current" ? "bg-black" : "bg-gray-300"
                    }`}
                  />
                )}
              </div>
              <p
                className={`mt-2 text-sm font-medium ${
                  step.status === "upcoming" ? "text-gray-500" : "text-black"
                }`}
              >
                {step.title}
              </p>
            </div>
          ))}
          {/* Progress line */}
          <div className="absolute top-4 left-0 w-full h-[2px] bg-gray-200 -z-10">
            <div
              className="h-full bg-black transition-all duration-300"
              style={{
                width: `${
                  ((currentStep - 1) / (steps.length - 1)) * 100
                }%`,
              }}
            />
          </div>
        </div>
      </div>
    );
  }
  
  