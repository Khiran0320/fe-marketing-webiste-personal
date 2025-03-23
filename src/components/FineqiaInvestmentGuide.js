import { useState } from 'react';

export default function FineqiaInvestmentGuide({ stepGuideData, images }) {
  const [expandedStep, setExpandedStep] = useState(1);

  const toggleStep = () => {
    setExpandedStep(expandedStep === 1 ? null : 1);
  };

  

  return (
    <div className="fineqia-invest">
      <div className="mt-10 bg-F1F0F0 min-h-screen">
        <main className="py-12 px-4 container">
          <h2 className="text-2xl font-bold mb-8">How to invest: A step-by-step guide</h2>
          <div className="mb-4 rounded-lg overflow-hidden bg-gray-200">
            <div className="p-4 flex justify-between items-center cursor-pointer" onClick={toggleStep}>
              <h3 className="text-2xl font-medium">Step 1:  <span className='font-small' >
                {" " + " " + stepGuideData?.stepGuideInvest.steps[0].description}
              </span>
              </h3>
              <button className="w-8 h-8 rounded-full border-none bg-white flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transform transition-transform ${expandedStep === 1 ? 'rotate-180' : ''}`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>

            {expandedStep === 1 && (
              <div className="p-4">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {images?.map((broker, index) => (
                    <div
                      key={index}
                      className="p-4 flex height-logo items-center justify-center rounded-md bg-white shadow cursor-pointer hover:shadow-md transition"
                    >
                      <img src={broker.fields?.file?.url} alt={broker.fields?.file?.fileName} className="wh-full" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>


          {stepGuideData?.stepGuideInvest?.steps?.slice(1).map((stepItem, index) => (
            <div key={index} className="mb-4 rounded-lg overflow-hidden bg-gray-200">
              <div className="p-4">
                <h3 className="text-2xl font-medium">
                  {`Step ${stepItem.step}: `}
                  <span className="font-small">{stepItem.description}</span>
                </h3>
              </div>
            </div>
          ))}

        </main>
      </div>
    </div>
  );
}