'use client';

import { useState } from 'react';

const ACCENT = 'from-green-500 to-green-700';
const BG = 'bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900';
const ACCENT_TEXT = 'text-green-400';
const ACCENT_BORDER = 'border-green-500/30';
const ACCENT_BG = 'bg-green-500/10';

interface FormState {
  propertyType: string;
  features: string;
  neighborhood: string;
  price: string;
  targetBuyer: string;
}

export default function ListingDescriptionPage() {
  const [form, setForm] = useState<FormState>({ propertyType: '', features: '', neighborhood: '', price: '', targetBuyer: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are a professional real estate copywriter specializing in luxury and residential property listings. Generate an engaging, SEO-optimized real estate listing description based on:

**Property Type:** ${form.propertyType || 'Not specified'}
**Key Features & Details:** ${form.features || 'Not specified'}
**Neighborhood & Location:** ${form.neighborhood || 'Not specified'}
**Price Range:** ${form.price || 'Not specified'}
**Target Buyer/Renter:** ${form.targetBuyer || 'Not specified'}

Please provide:
1. A compelling headline (under 70 characters for SEO)
2. A hook paragraph that sells the lifestyle, not just the property
3. A feature-rich description organized by room/area
4. Neighborhood highlights and nearby amenities
5. SEO keywords naturally integrated throughout
6. A call-to-action closing paragraph
7. Social media versions (Facebook, Instagram, X/Twitter)

Format with clear markdown headings. Make it feel aspirational yet honest. Do not make up specific square footage or features not provided.`,
        }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      setOutput(data.result || 'No output generated.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <div className={`min-h-screen ${BG} text-gray-100`}>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className={`inline-block p-3 rounded-2xl ${ACCENT_BG} border ${ACCENT_BORDER} mb-4`}>
            <svg className={`w-10 h-10 ${ACCENT_TEXT}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Real Estate Listing Generator</h1>
          <p className="text-gray-400 text-sm">SEO-optimized property descriptions that sell faster</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className={`rounded-xl p-6 ${ACCENT_BG} border ${ACCENT_BORDER} space-y-4`}>
            <h2 className={`font-semibold ${ACCENT_TEXT} text-sm uppercase tracking-wider`}>Property Details</h2>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Property Type</label>
              <select value={form.propertyType} onChange={update('propertyType')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-green-500/60">
                <option value="">Select type...</option>
                {['Single Family Home', 'Condo', 'Townhouse', 'Multi-Family', 'Luxury Estate', 'Cottage/Cabin', 'Townhome', 'Apartment', 'Vacation Home'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Key Features &amp; Details</label>
              <textarea value={form.features} onChange={update('features')} rows={4} placeholder="e.g., 3 bed, 2 bath, updated kitchen with quartz counters, hardwood floors throughout, 2-car garage, fenced backyard with mature trees, natural light, smart home features, newly renovated bathrooms..." className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-green-500/60 placeholder-gray-600 resize-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Neighborhood &amp; Location</label>
              <textarea value={form.neighborhood} onChange={update('neighborhood')} rows={2} placeholder="e.g., Quiet cul-de-sac in top-rated school district, 5 min to downtown, walk to parks and restaurants, low HOA..." className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-green-500/60 placeholder-gray-600 resize-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Price Range</label>
              <input value={form.price} onChange={update('price')} placeholder="e.g., $650,000 - $750,000" className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-green-500/60 placeholder-gray-600" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Target Buyer</label>
              <select value={form.targetBuyer} onChange={update('targetBuyer')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-green-500/60">
                <option value="">Select target buyer...</option>
                {['First-Time Homebuyer', 'Growing Family', 'Retiree/Downsizer', 'Investor', 'Luxury Buyer', 'Remote Worker', 'Move-Up Buyer', 'Multi-Generational'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <button type="submit" disabled={loading} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${loading ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : `bg-gradient-to-r ${ACCENT} text-white hover:opacity-90 shadow-lg`}`}>
            {loading ? 'Writing Listing...' : 'Generate Listing Description'}
          </button>

          {error && <div className="rounded-lg p-4 bg-red-900/20 border border-red-500/30 text-red-400 text-sm">{error}</div>}

          {output && (
            <div className="rounded-xl border border-gray-700 bg-gray-900/80 p-6">
              <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
