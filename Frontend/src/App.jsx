import { useMemo, useState } from 'react'
import './App.css'

const units = [
  { unit: 'A-101', tenant: 'Priya Sharma', rent: 28000, due: 'Paid', dueDate: 'Dec 5, 2026', initials: 'PS', tone: 'purple' },
  { unit: 'A-102', tenant: 'Arjun Mehta', rent: 32000, due: 'Due soon', dueDate: 'Dec 18, 2026', initials: 'AM', tone: 'blue' },
  { unit: 'A-103', tenant: 'Vacant', rent: 30000, due: 'Vacant', dueDate: 'Ready to lease', initials: '+', tone: 'empty' },
  { unit: 'B-201', tenant: 'Karan Patel', rent: 25000, due: 'Overdue', dueDate: 'Due Dec 10, 2026', initials: 'KP', tone: 'orange' },
]
const requests = [
  { title: 'Water leakage in kitchen', unit: 'A-102 · Arjun Mehta', meta: 'Today, 10:32 AM', priority: 'High', status: 'Assigned', icon: '⌁' },
  { title: 'AC service required', unit: 'B-201 · Karan Patel', meta: 'Yesterday, 4:15 PM', priority: 'Medium', status: 'In progress', icon: '◌' },
  { title: 'Replace corridor light', unit: 'Common area', meta: 'Dec 12, 11:40 AM', priority: 'Low', status: 'Submitted', icon: '✦' },
]
const nav = [['⌘', 'Overview'], ['▣', 'Properties'], ['◒', 'Tenants'], ['▤', 'Leases'], ['₹', 'Payments'], ['♧', 'Maintenance'], ['▱', 'Documents'], ['◫', 'Reports']]
const money = (value) => `₹${value.toLocaleString('en-IN')}`

function App() {
  const [active, setActive] = useState('Overview')
  const [showMenu, setShowMenu] = useState(false)
  const [showPropertyForm, setShowPropertyForm] = useState(false)
  const [propertyCount, setPropertyCount] = useState(4)
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const visibleUnits = useMemo(() => units.filter(({ unit, tenant }) => `${unit} ${tenant}`.toLowerCase().includes(search.toLowerCase())), [search])
  function saveProperty(event) { event.preventDefault(); setPropertyCount((count) => count + 1); setShowPropertyForm(false); setNotice('Property added successfully. You can now create units and invite tenants.'); setTimeout(() => setNotice(''), 4000) }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">H</span><span>Homewise</span></div>
      <div className="workspace"><span className="workspace-icon">A</span><div><b>Aman Kumar</b><small>Owner workspace</small></div><button aria-label="Switch workspace">⌄</button></div>
      <nav aria-label="Main navigation"><p className="nav-label">Workspace</p>{nav.map(([icon, label]) => <button key={label} onClick={() => setActive(label)} className={active === label ? 'nav-item active' : 'nav-item'}><i>{icon}</i>{label}{label === 'Maintenance' && <em>3</em>}</button>)}</nav>
      <div className="sidebar-bottom"><button className="nav-item"><i>?</i>Help center</button><button className="nav-item"><i>⚙</i>Settings</button><div className="upgrade"><span>✦</span><div><b>Unlock more</b><small>Upgrade your plan</small></div><button>→</button></div></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><div className="mobile-brand"><span className="brand-mark">H</span>Homewise</div><div className="search"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search anything..." /><kbd>⌘ K</kbd></div><div className="top-actions"><button aria-label="Notifications" className="icon-button">♧<b></b></button><button onClick={() => setShowMenu(!showMenu)} className="profile"><span>AK</span><i>⌄</i></button>{showMenu && <div className="profile-menu"><b>Aman Kumar</b><small>aman@example.com</small><hr/><button>Account settings</button><button>Sign out</button></div>}</div></header>
      <section className="page-heading"><div><p className="eyebrow">Tuesday, December 16</p><h1>Good morning, Aman <span>👋</span></h1><p className="subheading">Here’s what’s happening across your properties.</p></div><button className="primary" onClick={() => setShowPropertyForm(true)}><span>+</span> Add property</button></section>
      {notice && <div className="notice">✓ {notice}</div>}
      <section className="metrics" aria-label="Portfolio metrics">
        <Metric icon="⌂" tone="violet" label="Total properties" value={propertyCount} note="↑ 1" />
        <Metric icon="▦" tone="green" label="Occupancy rate" value={<>87.5<span>%</span></>} note="↑ 4.2%" />
        <Metric icon="₹" tone="blue" label="Rent collected" value={<>₹2.46<span>L</span></>} note="↑ 12.5%" />
        <Metric icon="◷" tone="orange" label="Outstanding dues" value="₹25,000" note="● 1 overdue" warning />
      </section>
      <section className="dashboard-grid">
        <article className="panel collection-panel"><div className="panel-head"><div><h2>Rent collection</h2><p>December 2026</p></div><button className="text-button">View report <span>→</span></button></div><div className="collection-body"><div className="donut"><div><b>76%</b><small>collected</small></div></div><div className="collection-stats"><div><span className="legend dot-green"></span><p>Collected <b>₹2,46,000</b></p></div><div><span className="legend dot-yellow"></span><p>Pending <b>₹52,000</b></p></div><div><span className="legend dot-red"></span><p>Overdue <b>₹25,000</b></p></div><hr/><p className="total">Expected this month <b>₹3,23,000</b></p></div></div></article>
        <article className="panel activity-panel"><div className="panel-head"><div><h2>Recent activity</h2><p>Latest updates from your portfolio</p></div><button className="text-button">View all <span>→</span></button></div><div className="activity-list"><Activity tone="green" icon="₹" title="Rent received" text="Priya Sharma paid rent for A-101" time="2h ago"/><Activity tone="purple" icon="▤" title="Lease signed" text="Arjun Mehta accepted the lease for A-102" time="5h ago"/><Activity tone="orange" icon="⌁" title="Maintenance request" text="New request from Karan Patel in B-201" time="1d ago"/></div></article>
      </section>
      <section className="panel unit-panel"><div className="panel-head"><div><h2>Units overview</h2><p>Quick view of your units and rent status</p></div><button onClick={() => setActive('Properties')} className="outline-button">Manage units <span>→</span></button></div><div className="table-wrap"><table><thead><tr><th>UNIT</th><th>TENANT</th><th>MONTHLY RENT</th><th>PAYMENT STATUS</th><th>DUE DATE</th><th></th></tr></thead><tbody>{visibleUnits.map((item) => <tr key={item.unit}><td><b>{item.unit}</b><small>Maple Residency</small></td><td><span className={`avatar ${item.tone}`}>{item.initials}</span>{item.tenant}</td><td>{money(item.rent)}</td><td><span className={`status ${item.due.toLowerCase().replace(' ', '-')}`}>{item.due === 'Paid' ? '✓ ' : ''}{item.due}</span></td><td className={item.due === 'Overdue' ? 'late' : ''}>{item.dueDate}</td><td><button className="more" aria-label={`Options for ${item.unit}`}>•••</button></td></tr>)}</tbody></table></div></section>
      <section className="panel requests"><div className="panel-head"><div><h2>Maintenance requests <span className="count">3</span></h2><p>Requests that need your attention</p></div><button onClick={() => setActive('Maintenance')} className="text-button">View all requests <span>→</span></button></div><div className="request-list">{requests.map((request) => <article key={request.title}><span className="request-icon">{request.icon}</span><div className="request-copy"><h3>{request.title}</h3><p>{request.unit}<i>•</i>{request.meta}</p></div><span className={`priority ${request.priority.toLowerCase()}`}>{request.priority}</span><span className="request-status">{request.status}</span><button className="more">•••</button></article>)}</div></section>
    </main>
    {showPropertyForm && <div className="modal-backdrop" role="presentation" onMouseDown={() => setShowPropertyForm(false)}><form className="modal" onSubmit={saveProperty} onMouseDown={(event) => event.stopPropagation()}><button type="button" className="close" onClick={() => setShowPropertyForm(false)}>×</button><p className="eyebrow">NEW PORTFOLIO</p><h2>Add a property</h2><p>Start by adding the building or home you manage.</p><label>Property name<input required placeholder="e.g. Maple Residency" /></label><label>Address<input required placeholder="Street, city, state" /></label><div className="form-row"><label>Property type<select defaultValue="Apartment"><option>Apartment</option><option>Independent house</option><option>Commercial</option></select></label><label>Number of units<input type="number" min="1" defaultValue="1" /></label></div><button className="primary full" type="submit">Add property</button></form></div>}
  </div>
}
function Metric({ icon, tone, label, value, note, warning }) { return <article><div className="metric-top"><span className={`metric-icon ${tone}`}>{icon}</span><button>•••</button></div><p>{label}</p><h2>{value}</h2><small><b className={warning ? 'warn' : 'up'}>{note}</b>{warning ? ' payment' : ' from last month'}</small></article> }
function Activity({ tone, icon, title, text, time }) { return <div><span className={`activity-icon ${tone}`}>{icon}</span><p><b>{title}</b><small>{text}</small></p><time>{time}</time></div> }
export default App
