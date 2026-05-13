import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [services, setServices] = useState({
    monitoring: true,
    ids: false,
    honeypot: false,
    scan: false,
  });

  const [activityLog, setActivityLog] = useState([
    "System initialized successfully",
    "Network monitoring service is active",
  ]);

  const [selectedAlert, setSelectedAlert] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);
  const [alertSearch, setAlertSearch] = useState("");

  const [deviceSearch, setDeviceSearch] = useState("");
  const [showAddDevice, setShowAddDevice] = useState(false);

  const [newDevice, setNewDevice] = useState({
    name: "",
    ip: "",
    type: "",
    status: "Online",
    risk: "Low",
  });

  const [devices, setDevices] = useState([
    {
      id: 1,
      name: "Router-01",
      ip: "192.168.1.1",
      type: "Router",
      status: "Online",
      risk: "Low",
    },
    {
      id: 2,
      name: "Server-02",
      ip: "192.168.1.10",
      type: "Server",
      status: "Online",
      risk: "High",
    },
    {
      id: 3,
      name: "PC-15",
      ip: "192.168.1.25",
      type: "Workstation",
      status: "Offline",
      risk: "Medium",
    },
  ]);

  const [incidents, setIncidents] = useState([
    {
      id: 1,
      title: "Malware detected on Server-02",
      severity: "Critical",
      status: "Investigating",
    },
    {
      id: 2,
      title: "Suspicious login attempts",
      severity: "Medium",
      status: "Contained",
    },
    {
      id: 3,
      title: "Port scanning activity",
      severity: "High",
      status: "Resolved",
    },
  ]);

  const alertDetails = {
    portScan: {
      type: "Port Scanning",
      sourceIp: "192.168.1.44",
      severity: "High",
      description:
        "Multiple ports were scanned from the same source IP within a short period.",
      action: "Block the source IP temporarily and review firewall rules.",
    },
    malware: {
      type: "Malware Activity",
      sourceIp: "192.168.1.60",
      severity: "Critical",
      description:
        "Suspicious malware-like behavior was detected on a monitored device.",
      action: "Isolate the affected device and start malware investigation.",
    },
    login: {
      type: "Failed Login Attempt",
      sourceIp: "192.168.1.20",
      severity: "Medium",
      description:
        "Several failed login attempts were detected for the same account.",
      action: "Review authentication logs and enforce password reset if needed.",
    },
  };

  const reportDetails = {
    security: {
      title: "Security Summary Report",
      summary:
        "This report summarizes active alerts, detected threats, incident status, and the overall security posture of the network.",
    },
    performance: {
      title: "Network Performance Report",
      summary:
        "This report reviews network traffic, device availability, service uptime, and performance indicators.",
    },
    compliance: {
      title: "Compliance Report",
      summary:
        "This report provides an overview of security compliance status based on internal policies and monitoring rules.",
    },
  };

  const alerts = [
    {
      id: "portScan",
      type: "Port Scanning",
      sourceIp: "192.168.1.44",
      severity: "High",
      time: "10:30 AM",
      status: "New",
    },
    {
      id: "malware",
      type: "Malware Activity",
      sourceIp: "192.168.1.60",
      severity: "Critical",
      time: "11:15 AM",
      status: "Open",
    },
    {
      id: "login",
      type: "Failed Login Attempt",
      sourceIp: "192.168.1.20",
      severity: "Medium",
      time: "12:05 PM",
      status: "Resolved",
    },
  ];

  const filteredAlerts = alerts.filter((alert) => {
    const searchText = alertSearch.toLowerCase();

    return (
      alert.type.toLowerCase().includes(searchText) ||
      alert.sourceIp.toLowerCase().includes(searchText) ||
      alert.severity.toLowerCase().includes(searchText) ||
      alert.status.toLowerCase().includes(searchText)
    );
  });

  const filteredDevices = devices.filter((device) => {
    const searchText = deviceSearch.toLowerCase();

    return (
      device.name.toLowerCase().includes(searchText) ||
      device.ip.toLowerCase().includes(searchText) ||
      device.type.toLowerCase().includes(searchText) ||
      device.status.toLowerCase().includes(searchText) ||
      device.risk.toLowerCase().includes(searchText)
    );
  });

  const alertsData = [
    { name: "Low", count: 5 },
    { name: "Medium", count: 6 },
    { name: "High", count: 4 },
    { name: "Critical", count: 3 },
  ];

  const trafficData = [
    { time: "10 AM", traffic: 20 },
    { time: "11 AM", traffic: 45 },
    { time: "12 PM", traffic: 35 },
    { time: "1 PM", traffic: 60 },
    { time: "2 PM", traffic: 50 },
  ];

  function handleLogin(e) {
    e.preventDefault();

    if (email === "admin@soc.com" && password === "123456") {
      setIsLoggedIn(true);
      setError("");
    } else {
      setError("Invalid email or password");
    }
  }

  function toggleService(serviceName, serviceLabel) {
    setServices((prev) => {
      const newStatus = !prev[serviceName];

      setActivityLog((oldLogs) => [
        `${serviceLabel} ${newStatus ? "started" : "stopped"}`,
        ...oldLogs,
      ]);

      return {
        ...prev,
        [serviceName]: newStatus,
      };
    });
  }

  function handleAddDevice(e) {
    e.preventDefault();

    if (!newDevice.name || !newDevice.ip || !newDevice.type) {
      return;
    }

    const deviceToAdd = {
      id: Date.now(),
      ...newDevice,
    };

    setDevices([...devices, deviceToAdd]);

    setActivityLog((oldLogs) => [
      `New device added: ${newDevice.name}`,
      ...oldLogs,
    ]);

    setNewDevice({
      name: "",
      ip: "",
      type: "",
      status: "Online",
      risk: "Low",
    });

    setShowAddDevice(false);
  }

  function updateIncidentStatus(id, newStatus) {
    setIncidents((prevIncidents) =>
      prevIncidents.map((incident) =>
        incident.id === id ? { ...incident, status: newStatus } : incident
      )
    );

    setActivityLog((oldLogs) => [
      `Incident status updated to ${newStatus}`,
      ...oldLogs,
    ]);
  }

  if (!isLoggedIn) {
    return (
      <div className="login-page">
        <div className="login-card">
          <h1>SOC Platform</h1>
          <p>Login to access the security dashboard</p>

          <form onSubmit={handleLogin}>
            <label>Email</label>
            <input
              type="email"
              placeholder="admin@soc.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="123456"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <div className="error-message">{error}</div>}

            <button type="submit">Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>SOC Platform</h2>

        <ul>
          <li className="active">
            <a href="#dashboard">📊 Dashboard</a>
          </li>
          <li>
            <a href="#devices">💻 Network Devices</a>
          </li>
          <li>
            <a href="#alerts">🚨 Alerts</a>
          </li>
          <li>
            <a href="#attack-map">🌍 Attack Map</a>
          </li>
          <li>
            <a href="#incidents">🛡️ Incidents</a>
          </li>
          <li>
            <a href="#reports">📄 Reports</a>
          </li>
          <li>
            <a href="#settings">⚙️ Settings</a>
          </li>
        </ul>
      </aside>

      <main className="main-content" id="dashboard">
        <div className="top-bar">
          <div>
            <h1>Security Operations Dashboard</h1>
            <p>Network monitoring and cybersecurity overview</p>
          </div>

          <div className="user-area">
            <div className="user-box">Admin</div>
            <button className="logout-btn" onClick={() => setIsLoggedIn(false)}>
              Logout
            </button>
          </div>
        </div>

        <div className="cards">
          <div className="card">
            <h3>Total Devices</h3>
            <p>{devices.length}</p>
          </div>

          <div className="card">
            <h3>Active Alerts</h3>
            <p>14</p>
          </div>

          <div className="card">
            <h3>Critical Threats</h3>
            <p>3</p>
          </div>

          <div className="card">
            <h3>Network Health</h3>
            <p>87%</p>
          </div>
        </div>

        <section className="operations-section">
          <h2>Operations Control</h2>
          <p>Manage core SOC services and monitoring operations</p>

          <div className="operations-grid">
            <div className="operation-card">
              <h3>Network Monitoring</h3>
              <span className={services.monitoring ? "service-on" : "service-off"}>
                {services.monitoring ? "Running" : "Stopped"}
              </span>
              <button
                onClick={() =>
                  toggleService("monitoring", "Network Monitoring")
                }
              >
                {services.monitoring ? "Stop" : "Start"}
              </button>
            </div>

            <div className="operation-card">
              <h3>IDS Detection</h3>
              <span className={services.ids ? "service-on" : "service-off"}>
                {services.ids ? "Running" : "Stopped"}
              </span>
              <button onClick={() => toggleService("ids", "IDS Detection")}>
                {services.ids ? "Stop" : "Start"}
              </button>
            </div>

            <div className="operation-card">
              <h3>Honeypot</h3>
              <span className={services.honeypot ? "service-on" : "service-off"}>
                {services.honeypot ? "Running" : "Stopped"}
              </span>
              <button onClick={() => toggleService("honeypot", "Honeypot")}>
                {services.honeypot ? "Stop" : "Start"}
              </button>
            </div>

            <div className="operation-card">
              <h3>Network Scan</h3>
              <span className={services.scan ? "service-on" : "service-off"}>
                {services.scan ? "Running" : "Stopped"}
              </span>
              <button onClick={() => toggleService("scan", "Network Scan")}>
                {services.scan ? "Stop" : "Start"}
              </button>
            </div>
          </div>

          <div className="activity-log">
            <h3>Activity Log</h3>

            {activityLog.map((log, index) => (
              <div className="log-item" key={index}>
                {log}
              </div>
            ))}
          </div>
        </section>

        <div className="charts">
          <div className="chart-card">
            <h2>Alerts by Severity</h2>

            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={alertsData}>
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="count" fill="#38bdf8" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h2>Network Traffic</h2>

            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={trafficData}>
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="traffic"
                  stroke="#22c55e"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <section className="attack-map-section" id="attack-map">
          <div>
            <h2>Live Attack Map</h2>
            <p>Overview of detected cyber attacks by source location</p>
          </div>

          <div className="attack-map">
            <div className="map-point point-1"></div>
            <div className="map-point point-2"></div>
            <div className="map-point point-3"></div>

            <div className="map-label label-1">USA - DDoS</div>
            <div className="map-label label-2">Germany - Malware</div>
            <div className="map-label label-3">China - Port Scan</div>
          </div>
        </section>

        <section className="table-section" id="alerts">
          <div className="section-header">
            <h2>Recent Security Alerts</h2>

            <input
              className="search-input"
              type="text"
              placeholder="Search alerts..."
              value={alertSearch}
              onChange={(e) => setAlertSearch(e.target.value)}
            />
          </div>

          <table>
            <thead>
              <tr>
                <th>Alert Type</th>
                <th>Source IP</th>
                <th>Severity</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredAlerts.map((alert) => (
                <tr key={alert.id}>
                  <td>{alert.type}</td>
                  <td>{alert.sourceIp}</td>
                  <td>
                    <span className={`badge ${alert.severity.toLowerCase()}`}>
                      {alert.severity}
                    </span>
                  </td>
                  <td>{alert.time}</td>
                  <td>{alert.status}</td>
                  <td>
                    <button
                      className="details-btn"
                      onClick={() => setSelectedAlert(alertDetails[alert.id])}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}

              {filteredAlerts.length === 0 && (
                <tr>
                  <td colSpan="6">No alerts found</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

        <section className="table-section" id="devices">
          <div className="section-header">
            <h2>Network Devices</h2>

            <div className="devices-actions">
              <input
                className="search-input"
                type="text"
                placeholder="Search devices..."
                value={deviceSearch}
                onChange={(e) => setDeviceSearch(e.target.value)}
              />

              <button
                className="add-device-btn"
                onClick={() => setShowAddDevice(true)}
              >
                + Add Device
              </button>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>Device Name</th>
                <th>IP Address</th>
                <th>Type</th>
                <th>Status</th>
                <th>Risk Level</th>
              </tr>
            </thead>

            <tbody>
              {filteredDevices.map((device) => (
                <tr key={device.id}>
                  <td>{device.name}</td>
                  <td>{device.ip}</td>
                  <td>{device.type}</td>
                  <td>
                    <span
                      className={
                        device.status === "Online"
                          ? "status online"
                          : "status offline"
                      }
                    >
                      {device.status}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${device.risk.toLowerCase()}`}>
                      {device.risk}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredDevices.length === 0 && (
                <tr>
                  <td colSpan="5">No devices found</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

        <section className="incidents-section" id="incidents">
          <h2>Incident Response</h2>
          <p>Track and update the response status of security incidents</p>

          <div className="incident-list">
            {incidents.map((incident) => (
              <div className="incident-card" key={incident.id}>
                <div>
                  <h3>{incident.title}</h3>
                  <span className={`badge ${incident.severity.toLowerCase()}`}>
                    {incident.severity}
                  </span>
                </div>

                <div className="incident-status">
                  <p>
                    Current Status: <strong>{incident.status}</strong>
                  </p>

                  <div className="incident-actions">
                    <button
                      onClick={() =>
                        updateIncidentStatus(incident.id, "Investigating")
                      }
                    >
                      Investigate
                    </button>

                    <button
                      onClick={() =>
                        updateIncidentStatus(incident.id, "Contained")
                      }
                    >
                      Contain
                    </button>

                    <button
                      onClick={() =>
                        updateIncidentStatus(incident.id, "Resolved")
                      }
                    >
                      Resolve
                    </button>

                    <button
                      onClick={() => updateIncidentStatus(incident.id, "Closed")}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reports-section" id="reports">
          <h2>SOC Reports</h2>

          <div className="reports-grid">
            <div className="report-card">
              <h3>Security Summary Report</h3>
              <p>Daily overview of alerts, incidents, and threat levels.</p>
              <button onClick={() => setSelectedReport(reportDetails.security)}>
                Generate Report
              </button>
            </div>

            <div className="report-card">
              <h3>Network Performance Report</h3>
              <p>Analysis of network traffic, device status, and availability.</p>
              <button
                onClick={() => setSelectedReport(reportDetails.performance)}
              >
                Generate Report
              </button>
            </div>

            <div className="report-card">
              <h3>Compliance Report</h3>
              <p>Security compliance overview based on internal policies.</p>
              <button
                onClick={() => setSelectedReport(reportDetails.compliance)}
              >
                Generate Report
              </button>
            </div>
          </div>
        </section>

        <section className="settings-section" id="settings">
          <h2>System Settings</h2>

          <div className="settings-grid">
            <div className="setting-card">
              <h3>Alert Notifications</h3>
              <p>Enable real-time security alert notifications.</p>
              <span className="setting-status enabled">Enabled</span>
            </div>

            <div className="setting-card">
              <h3>Dark Mode</h3>
              <p>Use dark theme for SOC monitoring environment.</p>
              <span className="setting-status enabled">Enabled</span>
            </div>

            <div className="setting-card">
              <h3>Auto Report Generation</h3>
              <p>Automatically generate daily SOC reports.</p>
              <span className="setting-status disabled">Disabled</span>
            </div>
          </div>
        </section>

        {selectedAlert && (
          <div className="modal-overlay">
            <div className="alert-modal">
              <h2>Alert Details</h2>

              <p>
                <strong>Type:</strong> {selectedAlert.type}
              </p>

              <p>
                <strong>Source IP:</strong> {selectedAlert.sourceIp}
              </p>

              <p>
                <strong>Severity:</strong> {selectedAlert.severity}
              </p>

              <p>
                <strong>Description:</strong> {selectedAlert.description}
              </p>

              <p>
                <strong>Recommended Action:</strong> {selectedAlert.action}
              </p>

              <button onClick={() => setSelectedAlert(null)}>Close</button>
            </div>
          </div>
        )}

        {selectedReport && (
          <div className="modal-overlay">
            <div className="alert-modal">
              <h2>{selectedReport.title}</h2>

              <p>
                <strong>Report Summary:</strong> {selectedReport.summary}
              </p>

              <p>
                <strong>Status:</strong> Generated successfully
              </p>

              <button onClick={() => setSelectedReport(null)}>Close</button>
            </div>
          </div>
        )}

        {showAddDevice && (
          <div className="modal-overlay">
            <div className="alert-modal">
              <h2>Add New Device</h2>

              <form className="device-form" onSubmit={handleAddDevice}>
                <label>Device Name</label>
                <input
                  type="text"
                  placeholder="Example: PC-20"
                  value={newDevice.name}
                  onChange={(e) =>
                    setNewDevice({ ...newDevice, name: e.target.value })
                  }
                />

                <label>IP Address</label>
                <input
                  type="text"
                  placeholder="Example: 192.168.1.50"
                  value={newDevice.ip}
                  onChange={(e) =>
                    setNewDevice({ ...newDevice, ip: e.target.value })
                  }
                />

                <label>Device Type</label>
                <input
                  type="text"
                  placeholder="Example: Server / Router / Workstation"
                  value={newDevice.type}
                  onChange={(e) =>
                    setNewDevice({ ...newDevice, type: e.target.value })
                  }
                />

                <label>Status</label>
                <select
                  value={newDevice.status}
                  onChange={(e) =>
                    setNewDevice({ ...newDevice, status: e.target.value })
                  }
                >
                  <option>Online</option>
                  <option>Offline</option>
                </select>

                <label>Risk Level</label>
                <select
                  value={newDevice.risk}
                  onChange={(e) =>
                    setNewDevice({ ...newDevice, risk: e.target.value })
                  }
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>

                <div className="modal-actions">
                  <button type="submit">Add Device</button>
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setShowAddDevice(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;