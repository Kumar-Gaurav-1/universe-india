import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Onboarding.css';

const STEPS = [
    {
        title: 'Welcome to UniVerse India',
        subtitle: 'The university truth layer',
        description: 'Make informed decisions with verified data. Every number has a source, every claim has proof.',
        icon: '🎓',
        action: null
    },
    {
        title: 'Complete Your Profile',
        subtitle: 'Unlock personalized recommendations',
        description: 'Add your exam ranks, budget, and preferences to get universities matched to your needs.',
        icon: '👤',
        action: { label: 'Complete Profile', to: '/profile' }
    },
    {
        title: 'Explore & Compare',
        subtitle: 'Find your perfect fit',
        description: 'Browse 35+ universities, compare up to 4 side-by-side, and use our decision tools.',
        icon: '📊',
        action: { label: 'Browse Universities', to: '/universities' }
    }
];

export default function Onboarding({ onComplete }) {
    const [currentStep, setCurrentStep] = useState(0);
    const step = STEPS[currentStep];
    const isLastStep = currentStep === STEPS.length - 1;

    const handleNext = () => {
        if (isLastStep) {
            onComplete();
        } else {
            setCurrentStep(prev => prev + 1);
        }
    };

    const handleSkip = () => {
        onComplete();
    };

    return (
        <div className="onboarding-overlay">
            <div className="onboarding-modal">
                <button className="onboarding-skip" onClick={handleSkip}>
                    Skip
                </button>

                <div className="onboarding-content">
                    <div className="onboarding-icon">{step.icon}</div>
                    <h2 className="onboarding-title">{step.title}</h2>
                    <p className="onboarding-subtitle">{step.subtitle}</p>
                    <p className="onboarding-description">{step.description}</p>

                    {step.action && (
                        <Link
                            to={step.action.to}
                            className="btn btn-secondary onboarding-action"
                            onClick={onComplete}
                        >
                            {step.action.label}
                        </Link>
                    )}
                </div>

                <div className="onboarding-footer">
                    <div className="onboarding-dots">
                        {STEPS.map((_, index) => (
                            <button
                                key={index}
                                className={`onboarding-dot ${index === currentStep ? 'active' : ''}`}
                                onClick={() => setCurrentStep(index)}
                                aria-label={`Go to step ${index + 1}`}
                            />
                        ))}
                    </div>

                    <button className="btn btn-primary" onClick={handleNext}>
                        {isLastStep ? 'Get Started' : 'Next'}
                    </button>
                </div>
            </div>
        </div>
    );
}
