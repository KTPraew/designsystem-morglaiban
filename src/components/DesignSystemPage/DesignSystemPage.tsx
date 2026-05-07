'use client'

import { useState, type ReactNode } from 'react'
import { Button } from '../Button/Button'
import { Card } from '../Card/Card'
import { Chip } from '../Chip/Chip'
import { Input } from '../Input/Input'

// ── Data ──────────────────────────────────────────────────────────────────────

const colorGroups = [
  {
    label: 'Brand · Primary',
    swatches: [
      { name: 'primary-dark', hex: '#0F4F7A', light: false },
      { name: 'primary', hex: '#166EA8', light: false },
      { name: 'primary-light', hex: '#E8F3FB', light: true },
    ],
  },
  {
    label: 'Brand · Secondary',
    swatches: [
      { name: 'secondary-dark', hex: '#2D7277', light: false },
      { name: 'secondary', hex: '#419DA2', light: false },
      { name: 'secondary-light', hex: '#EAF6F6', light: true },
    ],
  },
  {
    label: 'Semantic',
    swatches: [
      { name: 'error', hex: '#C0392B', light: false },
      { name: 'error-light', hex: '#FDECEA', light: true },
      { name: 'success', hex: '#1E7E4E', light: false },
      { name: 'success-light', hex: '#E9F7EF', light: true },
      { name: 'warning', hex: '#8B5700', light: false },
      { name: 'warning-light', hex: '#FEF6E4', light: true },
    ],
  },
  {
    label: 'Neutral',
    swatches: [
      { name: 'neutral-900', hex: '#1A2332', light: false },
      { name: 'neutral-700', hex: '#3D4F60', light: false },
      { name: 'neutral-500', hex: '#7A8A99', light: false },
      { name: 'neutral-300', hex: '#C8D0DA', light: true },
      { name: 'neutral-200', hex: '#E8ECF0', light: true },
      { name: 'neutral', hex: '#F5F7FA', light: true },
      { name: 'surface', hex: '#FFFFFF', light: true },
    ],
  },
]

const typeScale = [
  { name: 'display', size: '36px', weight: '700', lh: '1.15', sample: 'Patient Health Portal' },
  { name: 'headline-lg', size: '28px', weight: '700', lh: '1.2', sample: 'My Appointments' },
  { name: 'headline-md', size: '22px', weight: '600', lh: '1.3', sample: 'Upcoming Visits' },
  { name: 'headline-sm', size: '18px', weight: '600', lh: '1.35', sample: 'Lab Results Ready' },
  { name: 'body-lg', size: '18px', weight: '400', lh: '1.6', sample: 'Your next appointment is on Wednesday, 14 May at 10:30.' },
  { name: 'body-md', size: '16px', weight: '400', lh: '1.6', sample: 'Please bring your insurance card and arrive 10 minutes early.' },
  { name: 'body-sm', size: '14px', weight: '400', lh: '1.55', sample: 'Results may take 3–5 business days to appear in your portal.' },
  { name: 'label-lg', size: '16px', weight: '500', lh: '1.4', sample: 'Book Appointment' },
  { name: 'label-md', size: '14px', weight: '500', lh: '1.4', sample: 'View Medical Records' },
  { name: 'label-sm', size: '12px', weight: '500', lh: '1.3', sample: 'STATUS · CONFIRMED' },
  { name: 'caption', size: '12px', weight: '400', lh: '1.4', sample: 'Last updated 7 May 2025 at 09:41' },
]

const spacingScale = [
  { name: 'xs', value: '4px', px: 4 },
  { name: 'sm', value: '8px', px: 8 },
  { name: 'md', value: '16px', px: 16 },
  { name: 'lg', value: '24px', px: 24 },
  { name: 'xl', value: '32px', px: 32 },
  { name: '2xl', value: '48px', px: 48 },
  { name: '3xl', value: '64px', px: 64 },
]

const radiusScale = [
  { name: 'none', value: '0px', px: 0 },
  { name: 'sm', value: '4px', px: 4 },
  { name: 'md', value: '8px', px: 8 },
  { name: 'lg', value: '12px', px: 12 },
  { name: 'xl', value: '16px', px: 16 },
  { name: '2xl', value: '24px', px: 24 },
  { name: 'full', value: '9999px', px: 32 },
]

const navItems = [
  { id: 'colors', label: 'Colors' },
  { id: 'typography', label: 'Typography' },
  { id: 'spacing', label: 'Spacing' },
  { id: 'radius', label: 'Border Radius' },
  { id: 'components', label: 'Components' },
]

// ── Sub-components ─────────────────────────────────────────────────────────────

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8">
      <p className="text-label-sm text-primary uppercase tracking-widest mb-1">{eyebrow}</p>
      <h2 className="text-headline-lg text-neutral-900">{title}</h2>
    </div>
  )
}

function ComponentBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-surface rounded-lg border border-neutral-200 overflow-hidden mb-4 last:mb-0">
      <div className="px-6 py-3 border-b border-neutral-200 bg-neutral">
        <p className="text-label-md text-neutral-700">{title}</p>
      </div>
      <div className="p-6">{children}</div>
    </div>
  )
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function DesignSystemPage() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const copyColor = (hex: string) => {
    navigator.clipboard.writeText(hex)
    setCopiedHex(hex)
    setTimeout(() => setCopiedHex(null), 1500)
  }

  return (
    <div className="min-h-screen bg-neutral font-sans">

      {/* Top bar */}
      <header className="bg-primary sticky top-0 z-20 border-b border-primary-dark">
        <div className="max-w-6xl mx-auto px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.svg"
              alt="Morglaiban"
              className="h-9 w-9 rounded-md shrink-0"
            />
            <span className="text-neutral-300 select-none">/</span>
            <span className="text-label-md text-primary-light">Design System</span>
          </div>
          <span className="text-label-sm text-primary-light bg-primary-dark/40 px-3 py-1 rounded-full">
            v0.1.0 · alpha
          </span>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-8 flex gap-12 py-10">

        {/* Sidebar nav */}
        <aside className="hidden lg:block w-44 shrink-0">
          <nav className="sticky top-24 flex flex-col gap-1">
            <p className="text-label-sm text-neutral-500 uppercase tracking-widest mb-3">Contents</p>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-left text-body-sm text-neutral-700 hover:text-primary py-1 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 space-y-20">

          {/* Colors */}
          <section id="colors">
            <SectionHeading eyebrow="Foundation" title="Colors" />
            <div className="space-y-8">
              {colorGroups.map((group) => (
                <div key={group.label}>
                  <p className="text-label-sm text-neutral-500 mb-3">{group.label}</p>
                  <div className="flex flex-wrap gap-3">
                    {group.swatches.map(({ name, hex, light }) => {
                      const copied = copiedHex === hex
                      const iconColor = light ? '#3D4F60' : '#FFFFFF'
                      return (
                        <div key={name} className="flex flex-col gap-1.5 w-28">
                          <button
                            onClick={() => copyColor(hex)}
                            title={`Copy ${hex}`}
                            className="group relative h-20 w-full rounded-lg border border-neutral-200 flex flex-col justify-end p-2.5 text-left transition-all hover:scale-105 hover:shadow-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                            style={{ backgroundColor: hex }}
                          >
                            {/* hover / copied overlay */}
                            <div
                              className={[
                                'absolute inset-0 rounded-lg flex items-center justify-center transition-opacity',
                                light ? 'bg-black/10' : 'bg-white/15',
                                copied ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
                              ].join(' ')}
                            >
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${light ? 'bg-black/15' : 'bg-white/20'}`}>
                                {copied ? (
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                  </svg>
                                ) : (
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                  </svg>
                                )}
                              </div>
                            </div>

                            {/* hex label */}
                            <span
                              className="relative text-[10px] font-mono leading-tight"
                              style={{ color: iconColor }}
                            >
                              {copied ? '✓ Copied!' : hex}
                            </span>
                          </button>
                          <span className="text-caption text-neutral-700 font-medium leading-tight">{name}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Typography */}
          <section id="typography">
            <SectionHeading eyebrow="Foundation" title="Typography" />
            <p className="text-body-md text-neutral-500 -mt-4 mb-6">Sarabun — Thai &amp; Latin</p>
            <div className="bg-surface rounded-lg border border-neutral-200 divide-y divide-neutral-200">
              {typeScale.map(({ name, size, weight, lh, sample }) => (
                <div key={name} className="flex items-start gap-6 px-6 py-5">
                  <div className="w-36 shrink-0 pt-0.5">
                    <p className="text-label-sm text-neutral-900 font-mono">{name}</p>
                    <p className="text-caption text-neutral-500 mt-0.5">{size} · {weight} · {lh}</p>
                  </div>
                  <p
                    className="text-neutral-900 flex-1"
                    style={{ fontSize: size, fontWeight: weight, lineHeight: lh }}
                  >
                    {sample}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Spacing */}
          <section id="spacing">
            <SectionHeading eyebrow="Foundation" title="Spacing" />
            <div className="bg-surface rounded-lg border border-neutral-200 divide-y divide-neutral-200">
              {spacingScale.map(({ name, value, px }) => (
                <div key={name} className="flex items-center gap-6 px-6 py-4">
                  <div className="w-16 shrink-0">
                    <p className="text-label-sm text-neutral-900 font-mono">{name}</p>
                    <p className="text-caption text-neutral-500">{value}</p>
                  </div>
                  <div className="flex-1 flex items-center gap-3">
                    <div
                      className="h-7 rounded-sm bg-primary-light border border-primary shrink-0"
                      style={{ width: px * 3 }}
                    />
                    <span className="text-caption text-neutral-500">{px}px</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Border Radius */}
          <section id="radius">
            <SectionHeading eyebrow="Foundation" title="Border Radius" />
            <div className="flex flex-wrap gap-8">
              {radiusScale.map(({ name, value, px }) => (
                <div key={name} className="flex flex-col items-center gap-3">
                  <div
                    className="w-20 h-20 bg-primary-light border-2 border-primary"
                    style={{ borderRadius: px }}
                  />
                  <div className="text-center">
                    <p className="text-label-sm text-neutral-900">{name}</p>
                    <p className="text-caption text-neutral-500">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Components */}
          <section id="components">
            <SectionHeading eyebrow="Components" title="Component Gallery" />

            <ComponentBlock title="Button — Variants">
              <div className="flex flex-wrap gap-3 items-center">
                <Button variant="primary">Book Appointment</Button>
                <Button variant="secondary">View Records</Button>
                <Button variant="ghost">Cancel</Button>
                <Button variant="danger">Cancel Appointment</Button>
                <Button variant="primary" disabled>Disabled</Button>
              </div>
            </ComponentBlock>

            <ComponentBlock title="Button — Sizes">
              <div className="flex flex-wrap gap-3 items-center">
                <Button variant="primary" size="sm">Small</Button>
                <Button variant="primary" size="md">Medium</Button>
                <Button variant="primary" size="lg">Large</Button>
                <Button variant="secondary" size="sm">Small</Button>
                <Button variant="secondary" size="md">Medium</Button>
                <Button variant="secondary" size="lg">Large</Button>
              </div>
            </ComponentBlock>

            <ComponentBlock title="Chip — Variants">
              <div className="flex flex-wrap gap-2">
                <Chip>Outpatient</Chip>
                <Chip variant="primary">Upcoming</Chip>
                <Chip variant="secondary">Health Check</Chip>
                <Chip variant="success">Confirmed</Chip>
                <Chip variant="warning">Action Required</Chip>
                <Chip variant="error">Cancelled</Chip>
              </div>
            </ComponentBlock>

            <ComponentBlock title="Chip — In context">
              <div className="flex flex-col gap-2 max-w-sm">
                {[
                  { name: 'General Checkup', time: '10:30 · Dr. Somchai', status: 'success' as const, label: 'Confirmed' },
                  { name: 'Blood Test', time: '14:00 · Lab A', status: 'warning' as const, label: 'Action Required' },
                  { name: 'X-Ray', time: '09:00 · Radiology', status: 'error' as const, label: 'Cancelled' },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between bg-neutral rounded-lg px-4 py-3 border border-neutral-200">
                    <div>
                      <p className="text-label-md text-neutral-900">{item.name}</p>
                      <p className="text-caption text-neutral-500">{item.time}</p>
                    </div>
                    <Chip variant={item.status}>{item.label}</Chip>
                  </div>
                ))}
              </div>
            </ComponentBlock>

            <ComponentBlock title="Card — Variants">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Card>
                  <p className="text-label-lg text-neutral-900">Appointment</p>
                  <p className="text-body-sm text-neutral-500 mt-1">Dr. Somchai · 14 May 2025</p>
                  <div className="mt-3"><Chip variant="success">Confirmed</Chip></div>
                </Card>
                <Card interactive>
                  <p className="text-label-lg text-neutral-900">Lab Results</p>
                  <p className="text-body-sm text-neutral-500 mt-1">Complete Blood Count</p>
                  <p className="text-caption text-primary mt-3">Tap to view →</p>
                </Card>
                <Card accent>
                  <p className="text-label-md text-secondary-dark font-semibold">Health Tip</p>
                  <p className="text-body-sm text-secondary-dark mt-1">
                    Drink 8 glasses of water daily to support kidney function.
                  </p>
                </Card>
              </div>
            </ComponentBlock>

            <ComponentBlock title="Input — States">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
                <Input label="Full Name" placeholder="Enter your full name" required />
                <Input
                  label="Phone Number"
                  placeholder="+66 8X XXX XXXX"
                  type="tel"
                  helperText="For appointment reminders."
                />
                <Input
                  label="HN Number"
                  placeholder="Enter HN"
                  error="HN number not found. Please check and try again."
                />
                <Input label="Patient ID" value="PT-2024-00123" disabled />
              </div>
            </ComponentBlock>
          </section>

        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-neutral-200 mt-20 py-8">
        <div className="max-w-6xl mx-auto px-8 flex items-center justify-between">
          <p className="text-caption text-neutral-500">Morglaiban Health Design System · v0.1.0</p>
          <p className="text-caption text-neutral-500">Built with Sarabun · Tailwind CSS · Next.js</p>
        </div>
      </footer>
    </div>
  )
}
