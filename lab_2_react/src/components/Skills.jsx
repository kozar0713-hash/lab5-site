function Skills() {
  return (
    <section id="skills" className="bg-white rounded-xl shadow-md p-6 border border-slate-200 mb-6">
      <h2 className="text-2xl font-bold text-blue-700 mb-4 border-b-2 border-blue-100 pb-2">
        Навички
      </h2>

      <div className="space-y-4">
        <div>
          <h3 className="font-semibold text-slate-800">Технічні</h3>
          <ul className="mt-2 list-disc list-inside text-slate-700 text-sm space-y-1">
            <li>Мережі: Cisco Packet Tracer, VLAN, OSPF, NAT, ACL, VPN</li>
            <li>Бази даних: MySQL / MariaDB, SQL, нормалізація</li>
            <li>Веб: HTML, CSS, JavaScript, PHP, React</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-slate-800">Інструменти</h3>
          <ul className="mt-2 list-disc list-inside text-slate-700 text-sm space-y-1">
            <li>Git, Wireshark, Linux, VS Code</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-slate-800">Мови</h3>
          <ul className="mt-2 list-disc list-inside text-slate-700 text-sm space-y-1">
            <li>Українська — рідна</li>
            <li>Англійська — середній рівень (B1)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Skills;