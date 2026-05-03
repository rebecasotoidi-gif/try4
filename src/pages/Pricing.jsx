// Pricing.jsx — Page component that assembles pricing cards with plan data.

import PricingCard from '../components/PricingCard/PricingCard';
import ThemeToggle from '../components/ThemeToggle/ThemeToggle';

function Pricing() {
    const hobbyPlan = {
        title: 'Hobby',
        priceAmount: 'Free',
        pricePeriod: null,
        includesText: 'Includes:',
        features: ['No credit card required', 'Limited Agent requests', 'Limited Tab completions'],
        buttonText: 'Download',
        buttonVariant: 'secondary',
    };
    const proPlan = {
        title: 'Pro',
        priceAmount: '$20',
        pricePeriod: '/mo.',
        includesText: 'Everything in Hobby, plus:',
        features: [
            'Extended limits on Agent',
            'Unlimited Tab completions',
            'Background Agents',
            'Maximum context windows',
        ],
        buttonText: 'Get Pro',
        buttonVariant: 'primary',
    };

    return (
        <>
            <div className="fixed top-4 left-1/2 z-10 flex w-[min(42rem,calc(100vw-2rem))] -translate-x-1/2 flex-col items-center gap-2 sm:flex-row sm:justify-between sm:gap-4">
                <p className="text-center text-sm text-text-secondary bg-card px-4 py-2 rounded-lg shadow-sm ring-1 ring-black/5 dark:ring-white/10">
                    <strong className="text-text-primary">React App</strong> — Vite + Tailwind tokens.
                    <span className="hidden sm:inline"> Theme: top-right button or </span>
                    <code className="mx-1 rounded bg-btn-secondary px-1.5 py-0.5 text-xs text-text-primary">
                        applyTheme(&apos;dark&apos;)
                    </code>
                    <span className="hidden sm:inline"> in code — see </span>
                    <span className="sm:hidden"> See </span>
                    <code className="rounded bg-btn-secondary px-1.5 py-0.5 text-xs text-text-primary">index.css</code> header.
                </p>
                <div className="shrink-0">
                    <ThemeToggle />
                </div>
            </div>

            <div className="flex gap-6 justify-center items-start">
                <PricingCard {...hobbyPlan} />
                <PricingCard {...proPlan} />
            </div>
        </>
    );
}

export default Pricing;
