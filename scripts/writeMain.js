const fs = require('fs');
const lines = [];
lines.push('const TABS = ["Overview","Users","Hotels","Services","Restaurants","Jobs"];');
lines.push('');
lines.push('export default function AdminDashboard() {');
lines.push('  const { currentUser, logout } = useAuth();');
lines.push('  const [activeTab, setActiveTab] = React.useState("Overview");');
lines.push('  const users = load(LS_USERS, []);');
