import React from 'react';
import { Users, GraduationCap, Calendar, TrendingUp, MoreHorizontal } from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon, color }) => (
    <div className="card flex items-start justify-between p-6">
        <div>
            <p className="text-sm font-medium text-gray-500 mb-1" style={{ color: 'hsl(var(--text-muted))' }}>{title}</p>
            <h3 className="text-3xl font-bold mb-2">{value}</h3>
            <p className={`text-xs font-medium flex items-center gap-1 ${change.startsWith('+') ? 'text-emerald-600' : 'text-red-500'}`}>
                <TrendingUp size={14} />
                {change} from last month
            </p>
        </div>
        <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-white shadow-sm`}>
            <Icon size={24} className="text-white" />
        </div>
    </div>
);

const Dashboard = () => {
    const [stats, setStats] = React.useState([
        { title: 'Total Students', value: '...', change: '...', icon: Users, color: 'bg-blue-500' },
        { title: 'Total Teachers', value: '...', change: '...', icon: GraduationCap, color: 'bg-purple-500' },
        { title: 'Events', value: '...', change: '...', icon: Calendar, color: 'bg-orange-500' },
    ]);
    const [activities, setActivities] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, activitiesRes] = await Promise.all([
                    fetch('/api/dashboard'),
                    fetch('/api/activities')
                ]);

                const statsData = await statsRes.json();
                const activitiesData = await activitiesRes.json();

                setStats([
                    { title: 'Total Students', value: statsData.students.value.toString(), change: statsData.students.change, icon: Users, color: 'bg-blue-500' },
                    { title: 'Total Teachers', value: statsData.teachers.value.toString(), change: statsData.teachers.change, icon: GraduationCap, color: 'bg-purple-500' },
                    { title: 'Events', value: statsData.events.value.toString(), change: statsData.events.change, icon: Calendar, color: 'bg-orange-500' },
                ]);

                // Map API activities to UI format
                // API returns: { user, action, details, timestamp }
                // UI expects: { id, user, action, time, amount/status/subject }
                setActivities(activitiesData.map((act, index) => ({
                    id: act.id,
                    user: act.user,
                    action: act.action,
                    time: new Date(act.timestamp).toLocaleDateString(), // Simplification for now
                    amount: act.details // reusing details for the extra info field
                })));
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return <div className="p-8 text-center">Loading dashboard...</div>;
    }

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Activity */}
                <div className="card">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold">Recent Activity</h3>
                        <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal size={20} /></button>
                    </div>
                    <div className="space-y-6">
                        {activities.map((item) => (
                            <div key={item.id} className="flex items-center justify-between group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold text-sm">
                                        {item.user.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold">{item.user}</p>
                                        <p className="text-xs text-gray-500">{item.action}</p>
                                    </div>
                                </div>
                                <span className="text-xs text-gray-400">{item.time}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions / Chart Placeholder */}
                <div className="card flex flex-col justify-center items-center text-center p-8 border-dashed border-2 border-gray-100 bg-gray-50/50">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 text-blue-500">
                        <TrendingUp size={32} />
                    </div>
                    <h3 className="text-lg font-bold mb-2">Performance Overview</h3>
                    <p className="text-sm text-gray-500 max-w-xs mx-auto">
                        Chart visualization would go here. Showing student attendance trends over the last semester.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
