export default function Page() {
  const invoices = [
  { name: 'Delba de Oliveira', email: 'delba@oliveira.com', amount: '$89.41', img: '/customers/delba-de-oliveira.png' },
  { name: 'Jared Palmer', email: 'jared@palmer.com', amount: '$46.00', img: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: 'Lee Robinson', email: 'lee@robinson.com', amount: '$1.00', img: '/customers/lee-robinson.png' },
  { name: 'Tom Occhino', email: 'tom@occhino.com', amount: '$342.77', img: 'https://randomuser.me/api/portraits/men/52.jpg' },
  { name: 'Emi Kowalski', email: 'emi@kowalski.com', amount: '$142.46', img: 'https://randomuser.me/api/portraits/women/44.jpg' },
];

  // Jan - Dec sesuai grafik di slide
  const bars = [
    { m: 'Jan', h: 40 },
    { m: 'Feb', h: 20 },
    { m: 'Mar', h: 55 },
    { m: 'Apr', h: 75 },
    { m: 'May', h: 60 },
    { m: 'Jun', h: 50 },
    { m: 'Jul', h: 78 },
    { m: 'Aug', h: 85 },
    { m: 'Sep', h: 70 },
    { m: 'Oct', h: 60 },
    { m: 'Nov', h: 72 },
    { m: 'Dec', h: 105 },
  ];

  return (
    <div>
      <h1 style={{fontSize:26, fontWeight:800}}>Dashboard</h1>
      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginTop:16}}>
        <div style={{border:'1px solid #e2e8f0', borderRadius:12, padding:14, background:'white'}}><div>Collected</div><div style={{fontSize:22, fontWeight:800, marginTop:10}}>$1,106.36</div></div>
        <div style={{border:'1px solid #e2e8f0', borderRadius:12, padding:14, background:'white'}}><div>Pending</div><div style={{fontSize:22, fontWeight:800, marginTop:10}}>$1,339.11</div></div>
        <div style={{border:'1px solid #e2e8f0', borderRadius:12, padding:14, background:'white'}}><div>Total Invoices</div><div style={{fontSize:22, fontWeight:800, marginTop:10}}>15</div></div>
        <div style={{border:'1px solid #e2e8f0', borderRadius:12, padding:14, background:'white'}}><div>Total Customers</div><div style={{fontSize:22, fontWeight:800, marginTop:10}}>8</div></div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1.6fr 1fr', gap:12, marginTop:12}}>
        <div style={{border:'1px solid #e2e8f0', borderRadius:12, padding:16, background:'white'}}>
          <b>Recent Revenue</b>
          <div style={{display:'flex', alignItems:'flex-end', gap:10, height:180, marginTop:16}}>
            {bars.map((b)=>(
              <div key={b.m} style={{flex:1, textAlign:'center'}}>
                <div style={{height:b.h, background:'#93c5fd', borderRadius:'6px 6px 0 0'}}></div>
                <div style={{fontSize:11, marginTop:4}}>{b.m}</div>
              </div>
            ))}
          </div>
          <div style={{fontSize:12, color:'#64748b', marginTop:10}}>Last 12 months</div>
        </div>

        <div style={{border:'1px solid #e2e8f0', borderRadius:12, padding:16, background:'white'}}>
          <b>Latest Invoices</b>
          <div style={{marginTop:14, display:'flex', flexDirection:'column', gap:16}}>
            {invoices.map(inv=>(
              <div key={inv.email} style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div style={{display:'flex', gap:10, alignItems:'center'}}>
                  <img src={inv.img} alt={inv.name} style={{width:36, height:36, borderRadius:'50%', objectFit:'cover'}} />
                  <div><div style={{fontWeight:600, fontSize:14}}>{inv.name}</div><div style={{fontSize:11, color:'#64748b'}}>{inv.email}</div></div>
                </div>
                <b style={{fontSize:13}}>{inv.amount}</b>
              </div>
            ))}
          </div>
          <div style={{fontSize:12, color:'#64748b', marginTop:14}}>Updated just now</div>
        </div>
      </div>
    </div>
  );
}