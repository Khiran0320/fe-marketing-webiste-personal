import Link from 'next/link';
import { useState } from 'react';

export default function FineqiaInvestmentGuide({ stepGuideData, images }) {
    const [expandedStep, setExpandedStep] = useState(1);

    const toggleStep = () => {
        setExpandedStep(expandedStep === 1 ? null : 1);
    };
    { console.log(images) }
    return (
        <div className="fineqia-invest">
            <div className="mt-6 md:mt-10 light-mode card min-h-screen">
                <main className="py-6 md:py-12 px-4 md:px-6 lg:px-8 container mx-auto">
                    {/* Fixed heading with proper margin bottom and no duplicate properties */}
                    <h3 style={{ fontSize: "18px" }} className="text-xl text_heading md:text-2xl font-bold mb-4 md:mb-8">
                        How to invest: A step-by-step guide
                    </h3>

                    <div className="mb-4 accordion-item rounded-lg overflow-hidden bg-gray-200">
                        <div className="p-3 md:p-4 flex justify-between items-center cursor-pointer" onClick={toggleStep}>
                            <h3 className="text-base md:text-lg font-medium flex-grow pr-2">
                                Step 1: <span className="font-normal text-base md:text-lg">
                                    {stepGuideData?.stepGuideInvest.steps[0].description}
                                </span>
                            </h3>
                            <button className="w-6 h-6 md:w-8 md:h-8 rounded-full border-none bg-orange flex-shrink-0 flex items-center justify-center">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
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
                            <div className="p-3 md:p-4">
                                <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                    {images?.map((broker, index) => (
                                        <Link
                                            href={broker?.fields?.description}
                                            key={index}
                                        >
                                            <div
                                                className="broker-logo-container p-2 md:p-4 flex items-center justify-center rounded-md bg-white shadow cursor-pointer hover:shadow-md transition"
                                            >
                                                <img
                                                    src={broker.fields?.file?.url}
                                                    alt={broker.fields?.file?.fileName}
                                                    className="broker-logo max-h-full max-w-full object-contain"
                                                />
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {stepGuideData?.stepGuideInvest?.steps?.slice(1).map((stepItem, index) => (
                        <div key={index} className="mb-4 accordion-item rounded-lg overflow-hidden bg-gray-200">
                            <div className="p-3 md:p-4">
                                <h3 className="text-base md:text-lg font-medium">
                                    {`Step ${stepItem.step}: `}
                                    <span className="font-normal text-base md:text-lg">{stepItem.description}</span>
                                </h3>
                            </div>
                        </div>
                    ))}
                </main>
            </div>
        </div>
    );
}