import MainLayout from '../components/layout/MainLayout';
import '../styles/page-shell.css';

const settings = [
  { title: 'Theme', description: 'Light, dark, or adaptive UI' },
  { title: 'Notifications', description: 'Stay updated without distraction' },
  { title: 'Account', description: 'Manage your profile details' },
  { title: 'Security', description: 'Two-factor and privacy controls' },
];

export default function Settings() {
  return (
    <MainLayout>
      <section className="page-shell">
        <div className="page-shell__header">
          <div>
            <p className="page-shell__eyebrow">Preferences</p>
            <h2>Settings</h2>
          </div>
        </div>

        <div className="settings-grid">
          {settings.map((item) => (
            <article key={item.title} className="panel-card settings-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button className="page-shell__primary">Manage</button>
            </article>
          ))}
        </div>
      </section>
    </MainLayout>
  );
}
