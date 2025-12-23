import React from 'react';
import { Mail, Phone, MoreVertical } from 'lucide-react';

const Teachers = () => {
    const [teachers, setTeachers] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchTeachers = async () => {
            try {
                const response = await fetch('/api/teachers');
                const data = await response.json();
                setTeachers(data);
            } catch (error) {
                console.error('Error fetching teachers:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchTeachers();
    }, []);

    if (loading) {
        return <div className="p-8 text-center">Loading staff directory...</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Staff Directory</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teachers.map((teacher) => (
                    <div key={teacher.id} className="card hover:shadow-lg transition-all group relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center text-2xl font-bold text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                                {teacher.name.charAt(0)}
                            </div>
                            <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={20} /></button>
                        </div>

                        <h3 className="text-lg font-bold text-gray-900">{teacher.name}</h3>
                        <p className="text-sm font-medium text-blue-600 mb-4">{teacher.subject}</p>

                        <div className="space-y-2 pt-4 border-t border-gray-50">
                            <div className="flex items-center gap-3 text-sm text-gray-500">
                                <Mail size={16} />
                                <span>{teacher.email}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-500">
                                <Phone size={16} />
                                <span>{teacher.phone}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Teachers;
