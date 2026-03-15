import Link from 'next/link';
import { CheckIcon } from '@heroicons/react/24/outline';

const tiers = [
  {
    name: 'Free Starter',
    id: 'tier-free',
    href: '/login',
    price: '$0',
    description: 'Perfect for quick, occasional tasks.',
    features: [
      'Access to Media Converter',
      'Access to Speech to Text',
      'Access to File Archiver',
      '10MB maximum file size limit',
      'Standard processing speed',
      'Community support',
    ],
    buttonText: 'Get Started for Free',
    popular: false,
    color: 'from-slate-400 to-slate-500',
  },
  {
    name: 'Pro Premium',
    id: 'tier-pro',
    href: '/login',
    price: '$9.99',
    description: 'For professionals who need maximum power and zero limits.',
    features: [
      'Access to all current and future tools',
      'Unlimited file sizes',
      'Priority lightning-fast processing',
      'Zero advertisements',
      'Ad-free experience',
      'Priority email support',
    ],
    buttonText: 'Upgrade to Pro',
    popular: true,
    color: 'from-violet-500 to-fuchsia-500',
  },
];

export default function PricingPage() {
  return (
    <div className="py-24 sm:py-32 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-violet-400">Pricing</h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 sm:text-5xl">
            Choose the right plan for you
          </p>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-slate-400">
          Whether you need to convert a quick file or process hours of audio, we have a plan that fits your workflow.
        </p>

        <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-auto lg:max-w-4xl lg:grid-cols-2 lg:gap-x-8 lg:gap-y-0">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`glass-panel p-8 xl:p-10 flex flex-col justify-between relative ${
                tier.popular ? 'ring-2 ring-violet-500 lg:z-10 bg-slate-800/60' : 'ring-1 ring-white/10'
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 right-6 -translate-y-1/2">
                   <span className="bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full shadow-lg">
                     Most Popular
                   </span>
                </div>
              )}
              
              <div>
                <div className="flex items-center justify-between gap-x-4">
                  <h3 id={tier.id} className={`text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${tier.color}`}>
                    {tier.name}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-400">{tier.description}</p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-white">{tier.price}</span>
                  <span className="text-sm font-semibold leading-6 text-slate-400">/month</span>
                </p>
                <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-slate-300">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-x-3">
                      <CheckIcon className={`h-6 w-5 flex-none ${tier.popular ? 'text-violet-400' : 'text-slate-500'}`} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={tier.href}
                aria-describedby={tier.id}
                className={`mt-8 block rounded-md py-3 px-3 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  tier.popular
                    ? 'glass-btn bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-sm hover:from-violet-400 hover:to-fuchsia-400 focus-visible:outline-violet-500'
                    : 'bg-white/10 text-white hover:bg-white/20 focus-visible:outline-white'
                }`}
              >
                {tier.buttonText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
