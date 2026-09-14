import React from 'react';
import { Volume2, BatteryCharging, Zap, Award, Droplets, Gamepad2, Wifi, ShieldCheck } from 'lucide-react';

export const BrandFeatures = () => {
  const benefits = [
    {
      icon: Volume2,
      color: '#ff1e27',
      title: 'Bionic Bass™ Sound',
      desc: 'Precision 10mm-50mm dynamic drivers custom EQ tuned for deep Indian rhythmic low-end.'
    },
    {
      icon: BatteryCharging,
      color: '#10b981',
      title: 'Monstrous Battery',
      desc: 'Up to 70 hours continuous playback so your playlist never cuts out mid-workout.'
    },
    {
      icon: Zap,
      color: '#f59e0b',
      title: 'ASAP™ Rapid Charge',
      desc: 'Running late? Just 10 minutes of juice delivers an astounding 10 hours of playtime.'
    },
    {
      icon: Award,
      color: '#8b5cf6',
      title: 'Aircraft-Grade Armor',
      desc: 'Fighter-jet titanium, zinc-alloy unibodies, and ballistic braided cables built for life.'
    },
    {
      icon: Droplets,
      color: '#00f0ff',
      title: 'IPX7 Waterproofing',
      desc: 'Unshakeable defense against heavy monsoon rain, gym sweat, and accidental poolside splashes.'
    },
    {
      icon: Gamepad2,
      color: '#ec4899',
      title: '35ms BEAST™ Latency',
      desc: 'Zero audio delay between screen taps and gunfire in BGMI, Valorant, and COD Mobile.'
    },
    {
      icon: Wifi,
      color: '#3b82f6',
      title: 'Bluetooth 5.3 Multipoint',
      desc: 'Seamless dual pairing across laptop and phone with zero drops or lag.'
    },
    {
      icon: ShieldCheck,
      color: '#10b981',
      title: '1 Year Doorstep Warranty',
      desc: 'Direct brand replacement at your doorstep anywhere across India with zero hassle.'
    }
  ];

  return (
    <section className="section brand-features-root">
      <div className="container">
        <div className="features-header text-center">
          <span className="section-tag">ENGINEERED FOR THE RELENTLESS</span>
          <h2 className="section-heading">Why India Chooses AURA</h2>
          <p className="section-subtitle center-sub">
            Built from the ground up with relentless audio research and rugged durability.
          </p>
        </div>

        <div className="features-grid">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div key={idx} className="feature-card glass-panel">
                <div className="feature-icon-wrapper" style={{ backgroundColor: `${b.color}15`, borderColor: `${b.color}40` }}>
                  <Icon size={26} color={b.color} />
                </div>
                <h3 className="feature-card-title">{b.title}</h3>
                <p className="feature-card-desc">{b.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .brand-features-root {
          background: #08090d;
          border-top: 1px solid var(--border-subtle);
        }
        .features-header {
          text-align: center;
          margin-bottom: 56px;
        }
        .center-sub {
          margin-left: auto;
          margin-right: auto;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 20px;
        }
        @media (min-width: 640px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .features-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 24px;
          }
        }
        .feature-card {
          padding: 28px 24px;
          border-radius: var(--radius-lg);
          transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
        }
        .feature-card:hover {
          transform: translateY(-6px);
          border-color: rgba(255, 255, 255, 0.2);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.6);
        }
        .feature-icon-wrapper {
          width: 54px;
          height: 54px;
          border-radius: 14px;
          border: 1px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }
        .feature-card-title {
          font-size: 1.15rem;
          font-weight: 800;
          color: #fff;
          margin-bottom: 8px;
        }
        .feature-card-desc {
          font-size: 0.88rem;
          line-height: 1.55;
          color: #94a3b8;
        }
      `}</style>
    </section>
  );
};
