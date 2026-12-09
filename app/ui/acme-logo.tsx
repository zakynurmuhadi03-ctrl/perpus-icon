import { GlobeAltIcon } from '@heroicons/react/24/outline';

export default function AcmeLogo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#2563eb',
        padding: '16px 20px',
        borderRadius: 10,
        color: 'white',
      }}
    >
      <GlobeAltIcon style={{ width: 28, height: 28, color: 'white' }} />
      <p style={{ fontSize: 22, fontWeight: 700, margin: 0, color: 'white' }}>Acme</p>
    </div>
  );
}